import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// speechMetadata and speechConfig require v1beta on @google/genai >= 2.29.1
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_SCENE_IDS = new Set([
  'scene-1',
  'scene-2',
  'scene-3',
  'scene-4',
  'scene-5',
  'scene-6',
]);

const DEFAULT_VOICE_STYLE =
  'Brisk, crisp, articulate modern brand strategist delivering a sharp executive keynote voiceover with confident energy. Clean English diction with natural Vietnamese pronunciation for Kem Tràng Tiền, Nhã Vị Non Sông, Cốm Làng Vòng, Nếp Cẩm Điện Biên, Bơ Đắk Lắk, Xoài Cát Hòa Lộc, Nét Xưa trong vị mới, Tết, and Giữ trọn phong vị, lưu giữ hồn di sản.';

const PAIR_VOICE_STYLE =
  `${DEFAULT_VOICE_STYLE} Speak both paragraphs crisply, leaving a clear one-second silent pause between the first and second paragraph.`;

const DISK_CACHE_DIR = path.join(os.tmpdir(), 'ktt-voiceover-cache-v2');
if (!fs.existsSync(DISK_CACHE_DIR)) {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
}

const voiceoverCache = new Map<string, string>();
const inFlightSynthesis = new Map<string, Promise<string>>();

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCacheHash(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

function readCachedWav(hash: string): string | null {
  const mem = voiceoverCache.get(hash);
  if (mem) return mem;
  const filePath = path.join(DISK_CACHE_DIR, `${hash}.wav`);
  if (fs.existsSync(filePath)) {
    const b64 = fs.readFileSync(filePath).toString('base64');
    voiceoverCache.set(hash, b64);
    return b64;
  }
  return null;
}

function writeCachedWav(hash: string, base64Audio: string): void {
  voiceoverCache.set(hash, base64Audio);
  try {
    const filePath = path.join(DISK_CACHE_DIR, `${hash}.wav`);
    fs.writeFileSync(filePath, Buffer.from(base64Audio, 'base64'));
  } catch {
    // Non-fatal if temp disk write fails
  }
}

function buildWavFromPcm(
  pcmData: Buffer,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): Buffer {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmData.length, 40);
  return Buffer.concat([header, pcmData]);
}

function getWavDurationSec(base64Audio: string): number {
  const buf = Buffer.from(base64Audio, 'base64');
  if (buf.length <= 44) return 0;
  const sampleRate = buf.readUInt32LE(24) || 24000;
  const dataSize = Math.min(buf.readUInt32LE(40), buf.length - 44);
  return dataSize / (sampleRate * 2);
}

function splitPairedWav(
  combinedBase64: string,
  expectedRatio = 0.5
): [string, string] {
  const buf = Buffer.from(combinedBase64, 'base64');
  if (buf.length <= 44 + 4000) {
    return [combinedBase64, combinedBase64];
  }

  const sampleRate = buf.readUInt32LE(24) || 24000;
  const channels = buf.readUInt16LE(22) || 1;
  const bitsPerSample = buf.readUInt16LE(34) || 16;
  const dataSize = Math.min(buf.readUInt32LE(40), buf.length - 44);
  const pcm = buf.subarray(44, 44 + dataSize);
  const totalSamples = Math.floor(pcm.length / 2);

  // Locate silent pauses in the middle window (25% .. 75%) and weight by proximity to expectedRatio
  const winSamples = Math.max(1, Math.floor(sampleRate * 0.02));
  const startScan = Math.floor(totalSamples * 0.25);
  const endScan = Math.floor(totalSamples * 0.75);

  const candidates: Array<{ start: number; len: number; avgEnergy: number }> = [];
  let curStart = -1;
  let curLen = 0;
  let curEnergy = 0;

  let quietestMid = Math.floor(totalSamples * expectedRatio);
  let quietestScore = Number.MAX_SAFE_INTEGER;

  for (let i = startScan; i < endScan - winSamples; i += winSamples) {
    let maxAmp = 0;
    let sumSq = 0;
    for (let j = i; j < i + winSamples; j += 1) {
      const sample = Math.abs(pcm.readInt16LE(j * 2));
      if (sample > maxAmp) maxAmp = sample;
      sumSq += sample * sample;
    }
    const posRatio = (i + winSamples / 2) / totalSamples;
    const distPenalty = 1 + Math.abs(posRatio - expectedRatio) * 3;
    const weightedEnergy = sumSq * distPenalty;
    if (weightedEnergy < quietestScore) {
      quietestScore = weightedEnergy;
      quietestMid = i + Math.floor(winSamples / 2);
    }
    if (maxAmp < 400) {
      if (curStart < 0) {
        curStart = i;
        curLen = winSamples;
        curEnergy = sumSq;
      } else {
        curLen += winSamples;
        curEnergy += sumSq;
      }
    } else {
      if (curStart >= 0 && curLen >= Math.floor(sampleRate * 0.14)) {
        candidates.push({
          start: curStart,
          len: curLen,
          avgEnergy: curEnergy / curLen,
        });
      }
      curStart = -1;
      curLen = 0;
      curEnergy = 0;
    }
  }
  if (curStart >= 0 && curLen >= Math.floor(sampleRate * 0.14)) {
    candidates.push({
      start: curStart,
      len: curLen,
      avgEnergy: curEnergy / curLen,
    });
  }

  let splitSample = quietestMid;
  if (candidates.length > 0) {
    candidates.sort((a, b) => {
      const midA = (a.start + a.len / 2) / totalSamples;
      const midB = (b.start + b.len / 2) / totalSamples;
      const scoreA = a.len / sampleRate - Math.abs(midA - expectedRatio) * 0.85;
      const scoreB = b.len / sampleRate - Math.abs(midB - expectedRatio) * 0.85;
      return scoreB - scoreA;
    });
    const best = candidates[0];
    splitSample = best.start + Math.floor(best.len / 2);
  }

  const splitByte = Math.max(
    2,
    Math.min(pcm.length - 2, splitSample * 2)
  );
  const firstPcm = pcm.subarray(0, splitByte);
  const secondPcm = pcm.subarray(splitByte);

  const wav1 = buildWavFromPcm(firstPcm, sampleRate, channels, bitsPerSample);
  const wav2 = buildWavFromPcm(secondPcm, sampleRate, channels, bitsPerSample);

  return [wav1.toString('base64'), wav2.toString('base64')];
}

async function synthesizeSpeechRaw(
  script: string,
  style: string
): Promise<string> {
  const maxAttempts = 2;
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: script,
                speechMetadata: {
                  style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error('Empty audio payload returned by TTS model.');
      }

      return base64Audio;
    } catch (error) {
      lastError = error;
      const errMsg = error instanceof Error ? error.message : String(error);
      if (errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429')) {
        // Respect short retry delay if present, cap wait for interactive UX
        if (attempt < maxAttempts) {
          await sleep(4500);
          continue;
        }
      } else if (attempt < maxAttempts) {
        await sleep(450);
        continue;
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Unable to synthesize voiceover audio.');
}

async function synthesizeWithCache(
  cacheKey: string,
  script: string,
  style: string
): Promise<string> {
  const hash = getCacheHash(cacheKey);
  const cached = readCachedWav(hash);
  if (cached) return cached;

  let task = inFlightSynthesis.get(hash);
  if (!task) {
    task = synthesizeSpeechRaw(script, style)
      .then((audioBase64) => {
        writeCachedWav(hash, audioBase64);
        inFlightSynthesis.delete(hash);
        return audioBase64;
      })
      .catch((err) => {
        inFlightSynthesis.delete(hash);
        throw err;
      });
    inFlightSynthesis.set(hash, task);
  }
  return task;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  // Batched 3-request synthesis for all 6 scenes (stays strictly <= 3 RPM free-tier limit)
  app.post(
    '/api/executive-film/voiceover-suite',
    async (req: Request, res: Response) => {
      try {
        if (!process.env.GEMINI_API_KEY) {
          res.status(503).json({
            error:
              'Gemini API key is not configured on the server. Set GEMINI_API_KEY in Settings > Secrets.',
            code: 'MISSING_API_KEY',
          });
          return;
        }

        const body = req.body as {
          scenes?: Array<{
            sceneId?: unknown;
            script?: unknown;
            styleHint?: unknown;
          }>;
        };

        if (!Array.isArray(body?.scenes) || body.scenes.length !== 6) {
          res.status(400).json({
            error: 'Expected 6 scene scripts in suite payload.',
            code: 'INVALID_SUITE',
          });
          return;
        }

        const parsed = body.scenes.map((item) => ({
          sceneId:
            typeof item?.sceneId === 'string' ? item.sceneId.trim() : '',
          script: typeof item?.script === 'string' ? item.script.trim() : '',
          styleHint:
            typeof item?.styleHint === 'string'
              ? item.styleHint.trim().slice(0, 400)
              : '',
        }));

        for (const item of parsed) {
          if (!ALLOWED_SCENE_IDS.has(item.sceneId)) {
            res.status(400).json({
              error: `Invalid sceneId: ${item.sceneId}`,
              code: 'INVALID_SCENE_ID',
            });
            return;
          }
          if (item.script.length < 4 || item.script.length > 600) {
            res.status(400).json({
              error: `Invalid script length for ${item.sceneId}`,
              code: 'INVALID_SCRIPT',
            });
            return;
          }
        }

        const buildSingleStyle = (hint: string) =>
          hint ? `${DEFAULT_VOICE_STYLE} ${hint}` : DEFAULT_VOICE_STYLE;

        const buildPairStyle = (hintA: string, hintB: string) => {
          const combinedHints = [hintA, hintB].filter(Boolean).join(' ');
          return combinedHints
            ? `${PAIR_VOICE_STYLE} ${combinedHints}`
            : PAIR_VOICE_STYLE;
        };

        // Check if all 6 scenes are already cached on disk/memory first
        const resolvedClips = new Map<string, string>();
        for (const item of parsed) {
          const singleStyle = buildSingleStyle(item.styleHint);
          const singleHash = getCacheHash(
            `${item.sceneId}|${singleStyle}|${item.script}`
          );
          const hit = readCachedWav(singleHash);
          if (hit) {
            resolvedClips.set(item.sceneId, hit);
          }
        }

        // Process uncached pairs in up to 3 paired TTS requests
        const pairs: Array<[number, number]> = [
          [0, 1],
          [2, 3],
          [4, 5],
        ];

        for (const [idxA, idxB] of pairs) {
          const a = parsed[idxA];
          const b = parsed[idxB];
          const styleA = buildSingleStyle(a.styleHint);
          const styleB = buildSingleStyle(b.styleHint);
          const hasA = resolvedClips.has(a.sceneId);
          const hasB = resolvedClips.has(b.sceneId);
          if (hasA && hasB) continue;

          if (hasA && !hasB) {
            const wavB = await synthesizeWithCache(
              `${b.sceneId}|${styleB}|${b.script}`,
              b.script,
              styleB
            );
            resolvedClips.set(b.sceneId, wavB);
            continue;
          }
          if (!hasA && hasB) {
            const wavA = await synthesizeWithCache(
              `${a.sceneId}|${styleA}|${a.script}`,
              a.script,
              styleA
            );
            resolvedClips.set(a.sceneId, wavA);
            continue;
          }

          const combinedScript = `${a.script}\n\n${b.script}`;
          const pairStyle = buildPairStyle(a.styleHint, b.styleHint);
          const combinedKey = `pair-v2|${a.sceneId}+${b.sceneId}|${pairStyle}|${combinedScript}`;
          const combinedWav = await synthesizeWithCache(
            combinedKey,
            combinedScript,
            pairStyle
          );
          const expectedRatio =
            a.script.length / Math.max(1, a.script.length + b.script.length);
          let [wavA, wavB] = splitPairedWav(combinedWav, expectedRatio);

          // Safeguard against partial/truncated pair output: re-synthesize clipped half cleanly
          if (a.script.length > 70 && getWavDurationSec(wavA) < 5.5) {
            wavA = await synthesizeWithCache(
              `${a.sceneId}|${styleA}|${a.script}`,
              a.script,
              styleA
            );
          }
          if (b.script.length > 70 && getWavDurationSec(wavB) < 5.5) {
            wavB = await synthesizeWithCache(
              `${b.sceneId}|${styleB}|${b.script}`,
              b.script,
              styleB
            );
          }

          writeCachedWav(
            getCacheHash(`${a.sceneId}|${styleA}|${a.script}`),
            wavA
          );
          writeCachedWav(
            getCacheHash(`${b.sceneId}|${styleB}|${b.script}`),
            wavB
          );
          resolvedClips.set(a.sceneId, wavA);
          resolvedClips.set(b.sceneId, wavB);
        }

        res.json({
          mimeType: 'audio/wav',
          clips: parsed.map((item) => ({
            sceneId: item.sceneId,
            audioBase64: resolvedClips.get(item.sceneId) ?? '',
          })),
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Voiceover synthesis failed.';
        const isQuota =
          message.includes('RESOURCE_EXHAUSTED') || message.includes('429');
        res.status(isQuota ? 429 : 502).json({
          error: isQuota
            ? 'Gemini voiceover free-tier rate limit reached momentarily. Wait a few seconds and retry, or play with music.'
            : message,
          code: isQuota ? 'RATE_LIMITED' : 'TTS_UPSTREAM_ERROR',
        });
      }
    }
  );

  // Single-scene fallback route
  app.post(
    '/api/executive-film/voiceover',
    async (req: Request, res: Response) => {
      try {
        if (!process.env.GEMINI_API_KEY) {
          res.status(503).json({
            error:
              'Gemini API key is not configured on the server. Set GEMINI_API_KEY in Settings > Secrets.',
            code: 'MISSING_API_KEY',
          });
          return;
        }

        const body = req.body as {
          sceneId?: unknown;
          script?: unknown;
          style?: unknown;
        };

        const sceneId =
          typeof body?.sceneId === 'string' ? body.sceneId.trim() : '';
        const script =
          typeof body?.script === 'string' ? body.script.trim() : '';
        const style =
          typeof body?.style === 'string' && body.style.trim().length > 0
            ? body.style.trim().slice(0, 600)
            : DEFAULT_VOICE_STYLE;

        if (!ALLOWED_SCENE_IDS.has(sceneId)) {
          res.status(400).json({
            error: 'Invalid or unsupported sceneId.',
            code: 'INVALID_SCENE_ID',
          });
          return;
        }

        if (script.length < 4 || script.length > 1200) {
          res.status(400).json({
            error: 'Voiceover script length is out of allowed range.',
            code: 'INVALID_SCRIPT',
          });
          return;
        }

        const audioBase64 = await synthesizeWithCache(
          `${sceneId}|${style}|${script}`,
          script,
          style
        );

        res.json({
          sceneId,
          mimeType: 'audio/wav',
          audioBase64,
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Voiceover synthesis failed.';
        res.status(502).json({
          error: message,
          code: 'TTS_UPSTREAM_ERROR',
        });
      }
    }
  );

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kem Tràng Tiền deck server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
