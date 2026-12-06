import {
  BGM_AUDIO_SRC,
  FILM_SCENES,
  POST_SPEECH_PAUSE_MS,
  type FilmSceneId,
} from '../data/executiveFilmData';

export interface AudioLoadProgress {
  bgmReady: boolean;
  voLoaded: number;
  voTotal: number;
  ttsError: string | null;
}

function decodeBase64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/** Gentle 15% orchestral bed beneath voiceover narration */
const BGM_TARGET_LEVEL = 0.15;
const VO_LEVEL = 0.96;

export class ExecutiveFilmAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private voGain: GainNode | null = null;

  private bgmBuffer: AudioBuffer | null = null;
  private voBuffers = new Map<FilmSceneId, AudioBuffer>();

  private activeBgmSource: AudioBufferSourceNode | null = null;
  private activeVoSource: AudioBufferSourceNode | null = null;
  private bgmStopTimer: number | null = null;
  private fallbackTimer: number | null = null;
  private playSessionToken = 0;

  private isMuted = false;
  private isDisposed = false;
  private preparePromise: Promise<AudioLoadProgress> | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = BGM_TARGET_LEVEL;
      this.bgmGain.connect(this.masterGain);

      this.voGain = this.ctx.createGain();
      this.voGain.gain.value = VO_LEVEL;
      this.voGain.connect(this.masterGain);
    }
    return this.ctx;
  }

  public async resumeContext(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  }

  public async prepareAssets(
    onProgress?: (progress: AudioLoadProgress) => void
  ): Promise<AudioLoadProgress> {
    if (this.preparePromise) {
      return this.preparePromise;
    }

    this.preparePromise = (async () => {
      const ctx = this.ensureContext();
      const state: AudioLoadProgress = {
        bgmReady: Boolean(this.bgmBuffer),
        voLoaded: this.voBuffers.size,
        voTotal: FILM_SCENES.length,
        ttsError: null,
      };
      onProgress?.({ ...state });

      const bgmTask = (async () => {
        if (this.bgmBuffer) return;
        try {
          const resp = await fetch(BGM_AUDIO_SRC);
          if (!resp.ok) {
            throw new Error(`Unable to fetch BGM (${resp.status})`);
          }
          const arr = await resp.arrayBuffer();
          if (this.isDisposed) return;
          this.bgmBuffer = await ctx.decodeAudioData(arr);
          state.bgmReady = true;
          onProgress?.({ ...state });
        } catch {
          state.bgmReady = false;
          onProgress?.({ ...state });
        }
      })();

      const voSuiteTask = (async () => {
        if (this.voBuffers.size === FILM_SCENES.length) {
          return;
        }
        try {
          const resp = await fetch('/api/executive-film/voiceover-suite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              scenes: FILM_SCENES.map((s) => ({
                sceneId: s.id,
                script: s.voiceoverScript,
                styleHint: s.phoneticStyleHint,
              })),
            }),
          });
          if (!resp.ok) {
            const errJson = (await resp.json().catch(() => null)) as {
              error?: string;
            } | null;
            throw new Error(
              errJson?.error ?? `Voiceover request failed (${resp.status})`
            );
          }
          const payload = (await resp.json()) as {
            clips?: Array<{ sceneId: FilmSceneId; audioBase64: string }>;
          };
          if (!payload.clips?.length) {
            throw new Error('Missing audio payload from server.');
          }
          for (const clip of payload.clips) {
            if (!clip.audioBase64) continue;
            const arr = decodeBase64ToArrayBuffer(clip.audioBase64);
            if (this.isDisposed) return;
            const decoded = await ctx.decodeAudioData(arr);
            this.voBuffers.set(clip.sceneId, decoded);
            state.voLoaded = this.voBuffers.size;
            onProgress?.({ ...state });
          }
        } catch (err) {
          if (!state.ttsError) {
            state.ttsError =
              err instanceof Error
                ? err.message
                : 'Voiceover narration unavailable.';
          }
          onProgress?.({ ...state });
        }
      })();

      await Promise.all([bgmTask, voSuiteTask]);
      return state;
    })();

    return this.preparePromise;
  }

  public retryVoiceoverPreparation(
    onProgress?: (progress: AudioLoadProgress) => void
  ): Promise<AudioLoadProgress> {
    this.preparePromise = null;
    return this.prepareAssets(onProgress);
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(muted ? 0 : 1, now, 0.04);
  }

  public getSceneTotalDurationSec(
    sceneId: FilmSceneId,
    leadDelaySec: number,
    fallbackDurationSec: number
  ): number {
    const buffer = this.voBuffers.get(sceneId);
    if (!buffer) return fallbackDurationSec;
    return leadDelaySec + buffer.duration + POST_SPEECH_PAUSE_MS / 1000;
  }

  public getEstimatedTotalDurationSec(): number {
    return FILM_SCENES.reduce(
      (sum, scene) =>
        sum +
        this.getSceneTotalDurationSec(
          scene.id,
          scene.voLeadDelaySec,
          scene.fallbackDurationSec
        ),
      0
    );
  }

  private clearActiveVoiceover(): void {
    this.playSessionToken += 1;

    if (this.fallbackTimer !== null) {
      window.clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }

    if (this.activeVoSource) {
      try {
        this.activeVoSource.onended = null;
        this.activeVoSource.stop();
        this.activeVoSource.disconnect();
      } catch {
        // ignore if already ended
      }
      this.activeVoSource = null;
    }
  }

  private clearActiveBgm(): void {
    if (this.bgmStopTimer !== null) {
      window.clearTimeout(this.bgmStopTimer);
      this.bgmStopTimer = null;
    }
    if (this.activeBgmSource) {
      try {
        this.activeBgmSource.onended = null;
        this.activeBgmSource.stop();
        this.activeBgmSource.disconnect();
      } catch {
        // ignore if already ended
      }
      this.activeBgmSource = null;
    }
  }

  public stop(): void {
    this.clearActiveVoiceover();
    this.clearActiveBgm();
  }

  public stopVoiceoverOnly(): void {
    this.clearActiveVoiceover();
  }

  public ensureBgmPlaying(bgmOffsetSec = 0): void {
    if (this.isDisposed || !this.bgmBuffer) return;
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (!this.bgmGain) return;

    if (this.bgmStopTimer !== null) {
      window.clearTimeout(this.bgmStopTimer);
      this.bgmStopTimer = null;
    }

    const now = ctx.currentTime;
    const g = this.bgmGain.gain;
    g.cancelScheduledValues(now);

    if (this.activeBgmSource) {
      g.setValueAtTime(Math.max(0.001, g.value), now);
      g.linearRampToValueAtTime(BGM_TARGET_LEVEL, now + 0.45);
      return;
    }

    const bgmSource = ctx.createBufferSource();
    bgmSource.buffer = this.bgmBuffer;
    bgmSource.loop = true;
    bgmSource.connect(this.bgmGain);

    g.setValueAtTime(0.001, now);
    g.linearRampToValueAtTime(BGM_TARGET_LEVEL, now + 1.0);

    const safeOffset = bgmOffsetSec % this.bgmBuffer.duration;
    bgmSource.start(now, safeOffset);
    this.activeBgmSource = bgmSource;
  }

  public fadeOutBgm(durationSec = 2.5): void {
    if (this.isDisposed || !this.ctx || !this.bgmGain || !this.activeBgmSource) {
      return;
    }

    if (this.bgmStopTimer !== null) {
      window.clearTimeout(this.bgmStopTimer);
      this.bgmStopTimer = null;
    }

    const now = this.ctx.currentTime;
    const g = this.bgmGain.gain;
    const currentGain = Math.max(0.001, Math.min(BGM_TARGET_LEVEL, g.value || BGM_TARGET_LEVEL));
    g.cancelScheduledValues(now);
    g.setValueAtTime(currentGain, now);
    g.linearRampToValueAtTime(0.0001, now + durationSec);

    const sourceToStop = this.activeBgmSource;
    this.bgmStopTimer = window.setTimeout(() => {
      this.bgmStopTimer = null;
      if (this.activeBgmSource === sourceToStop) {
        this.clearActiveBgm();
      }
    }, Math.ceil(durationSec * 1000) + 90);
  }

  /**
   * Plays the full voiceover clip for a scene from clipOffsetSec without ever truncating mid-sentence.
   * Calls onVoiceEnded once the AudioBufferSourceNode finishes cleanly (onended),
   * or after remaining fallback time if playing without TTS.
   */
  public playSceneVoiceover(
    sceneId: FilmSceneId,
    leadDelaySec: number,
    fallbackDurationSec: number,
    clipOffsetSec: number,
    onVoiceEnded: () => void
  ): void {
    if (this.isDisposed) return;
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    this.clearActiveVoiceover();
    const token = this.playSessionToken;

    const buffer = this.voBuffers.get(sceneId);
    if (!buffer || !this.voGain) {
      const remainingMs = Math.max(
        600,
        (fallbackDurationSec - clipOffsetSec) * 1000
      );
      this.fallbackTimer = window.setTimeout(() => {
        if (!this.isDisposed && this.playSessionToken === token) {
          onVoiceEnded();
        }
      }, remainingMs);
      return;
    }

    const effectiveDelaySec =
      clipOffsetSec > 0 ? 0 : Math.max(0, leadDelaySec);
    const startOffset = Math.max(
      0,
      Math.min(buffer.duration - 0.05, clipOffsetSec > 0 ? clipOffsetSec - leadDelaySec : 0)
    );

    const voSource = ctx.createBufferSource();
    voSource.buffer = buffer;
    voSource.connect(this.voGain);

    voSource.onended = () => {
      if (
        !this.isDisposed &&
        this.playSessionToken === token &&
        this.activeVoSource === voSource
      ) {
        this.activeVoSource = null;
        onVoiceEnded();
      }
    };

    const startAt = ctx.currentTime + effectiveDelaySec;
    voSource.start(startAt, Math.max(0, startOffset));
    this.activeVoSource = voSource;
  }

  public dispose(): void {
    this.isDisposed = true;
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
