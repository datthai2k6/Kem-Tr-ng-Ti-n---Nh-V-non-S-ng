import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EyeOff,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  FILM_ASSETS,
  FILM_SCENES,
  POST_SPEECH_PAUSE_MS,
  TITLE_INTRO_DURATION_MS,
} from '../../data/executiveFilmData';
import {
  ExecutiveFilmAudioEngine,
  type AudioLoadProgress,
} from '../../utils/executiveFilmAudio';
import {
  FilmScene1HeritageMarket,
  FilmScene2BrandAudit,
  FilmScene3ProductInnovation,
} from './FilmScenesPartOne';
import {
  FilmScene4StpPositioning,
  FilmScene5ImcInvestment,
  FilmScene6ExecutiveSummary,
} from './FilmScenesPartTwo';

const EASE = [0.22, 1, 0.36, 1] as const;

type PlayerStatus =
  | 'title-fade'
  | 'preparing'
  | 'ready'
  | 'playing'
  | 'paused'
  | 'summary';

export interface ExecutiveSummaryFilmPlayerProps {
  onNextSlide: () => void;
  onHideChromeChange?: (hidden: boolean) => void;
}

function formatTimecode(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function ExecutiveSummaryFilmPlayer({
  onNextSlide,
  onHideChromeChange,
}: ExecutiveSummaryFilmPlayerProps) {
  const [status, setStatus] = useState<PlayerStatus>('title-fade');
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [sceneElapsedSec, setSceneElapsedSec] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [controlsHidden, setControlsHidden] = useState(false);
  const [loadProgress, setLoadProgress] = useState<AudioLoadProgress>({
    bgmReady: false,
    voLoaded: 0,
    voTotal: FILM_SCENES.length,
    ttsError: null,
  });

  const audioRef = useRef<ExecutiveFilmAudioEngine | null>(null);
  const statusRef = useRef<PlayerStatus>('title-fade');
  const activeSceneIdxRef = useRef(0);
  const sceneElapsedRef = useRef(0);
  const pauseTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const assetsReadyRef = useRef(false);
  const introElapsedRef = useRef(false);
  const prepResultRef = useRef<AudioLoadProgress | null>(null);

  statusRef.current = status;
  activeSceneIdxRef.current = activeSceneIndex;
  sceneElapsedRef.current = sceneElapsedSec;

  const activeScene = FILM_SCENES[activeSceneIndex] ?? FILM_SCENES[0];

  const clearPauseTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  // Propagate Hide Controls chrome flag to parent App deck bar
  useEffect(() => {
    onHideChromeChange?.(controlsHidden);
    return () => {
      onHideChromeChange?.(false);
    };
  }, [controlsHidden, onHideChromeChange]);

  // Bottom-edge-only wake handler when Hide Controls is active
  useEffect(() => {
    if (!controlsHidden) return;

    const BOTTOM_EDGE_THRESHOLD_PX = 88;
    let attached = false;

    const handlePointerMove = (event: MouseEvent) => {
      if (event.clientY >= window.innerHeight - BOTTOM_EDGE_THRESHOLD_PX) {
        setControlsHidden(false);
      }
    };

    const handleTouchBottom = (event: TouchEvent) => {
      const touchY = event.touches[0]?.clientY;
      if (
        typeof touchY === 'number' &&
        touchY >= window.innerHeight - BOTTOM_EDGE_THRESHOLD_PX
      ) {
        setControlsHidden(false);
      }
    };

    const delayTimer = window.setTimeout(() => {
      attached = true;
      window.addEventListener('mousemove', handlePointerMove, {
        passive: true,
      });
      window.addEventListener('touchstart', handleTouchBottom, {
        passive: true,
      });
    }, 260);

    return () => {
      window.clearTimeout(delayTimer);
      if (attached) {
        window.removeEventListener('mousemove', handlePointerMove);
        window.removeEventListener('touchstart', handleTouchBottom);
      }
    };
  }, [controlsHidden]);

  const startScene = useCallback(
    async (targetIdx: number, resumeOffsetSec = 0) => {
      clearPauseTimer();
      const clampedIdx = Math.max(0, Math.min(FILM_SCENES.length - 1, targetIdx));
      const sceneSpec = FILM_SCENES[clampedIdx];
      const engine = audioRef.current;

      activeSceneIdxRef.current = clampedIdx;
      sceneElapsedRef.current = resumeOffsetSec;
      setActiveSceneIndex(clampedIdx);
      setSceneElapsedSec(resumeOffsetSec);
      lastFrameTimeRef.current = performance.now();
      setStatus('playing');

      if (!engine) return;
      await engine.resumeContext();
      engine.ensureBgmPlaying(sceneSpec.startSec + resumeOffsetSec);

      engine.playSceneVoiceover(
        sceneSpec.id,
        sceneSpec.voLeadDelaySec,
        sceneSpec.fallbackDurationSec,
        resumeOffsetSec,
        () => {
          // Audio ended cleanly — wait 0.7s luxury breath pause before next scene / summary hold
          clearPauseTimer();
          pauseTimerRef.current = window.setTimeout(() => {
            pauseTimerRef.current = null;
            if (statusRef.current !== 'playing') return;

            if (clampedIdx < FILM_SCENES.length - 1) {
              void startScene(clampedIdx + 1, 0);
            } else {
              // Closing line finished cleanly -> fade out Bèo Dạt Mây Trôi over 2.5s & hold Summary Board
              audioRef.current?.fadeOutBgm(2.5);
              setStatus('summary');
            }
          }, POST_SPEECH_PAUSE_MS);
        }
      );
    },
    [clearPauseTimer]
  );

  // Initialize Audio Engine + 1.0s Title Fade-In Pre-Roll
  useEffect(() => {
    const engine = new ExecutiveFilmAudioEngine();
    audioRef.current = engine;
    let cancelled = false;
    assetsReadyRef.current = false;
    introElapsedRef.current = false;

    const tryAutoStartAfterIntro = () => {
      if (cancelled || statusRef.current === 'summary') return;
      if (!introElapsedRef.current) return;

      if (assetsReadyRef.current) {
        const res = prepResultRef.current;
        if (res && (res.voLoaded === res.voTotal || !res.ttsError)) {
          setStatus('ready');
        } else {
          setStatus('preparing');
        }
      } else {
        setStatus('preparing');
      }
    };

    const introTimer = window.setTimeout(() => {
      introElapsedRef.current = true;
      tryAutoStartAfterIntro();
    }, TITLE_INTRO_DURATION_MS);

    void engine.resumeContext();
    void engine
      .prepareAssets((progress) => {
        if (!cancelled) {
          setLoadProgress(progress);
        }
      })
      .then((finalState) => {
        if (cancelled) return;
        assetsReadyRef.current = true;
        prepResultRef.current = finalState;
        if (introElapsedRef.current && statusRef.current === 'preparing') {
          if (finalState.voLoaded === finalState.voTotal || !finalState.ttsError) {
            setStatus('ready');
          }
        }
      });

    return () => {
      cancelled = true;
      window.clearTimeout(introTimer);
      clearPauseTimer();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      engine.dispose();
      audioRef.current = null;
    };
  }, [clearPauseTimer, startScene]);

  // 60fps Continuous Scene Elapsed Clock for Smooth Bars, Count-ups & Polylines
  useEffect(() => {
    if (status !== 'playing') {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (statusRef.current !== 'playing') return;
      const prevNow = lastFrameTimeRef.current ?? now;
      const deltaSec = Math.min(0.2, Math.max(0, (now - prevNow) / 1000));
      lastFrameTimeRef.current = now;

      const nextElapsed = sceneElapsedRef.current + deltaSec;
      sceneElapsedRef.current = nextElapsed;
      setSceneElapsedSec(nextElapsed);

      rafRef.current = requestAnimationFrame(tick);
    };

    lastFrameTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [status]);

  const handleTogglePlayPause = useCallback(() => {
    if (status === 'title-fade' || status === 'preparing') return;
    if (status === 'ready' || status === 'summary') {
      void startScene(0, 0);
      return;
    }
    if (status === 'playing') {
      clearPauseTimer();
      audioRef.current?.stop();
      setStatus('paused');
    } else {
      void startScene(activeSceneIdxRef.current, sceneElapsedRef.current);
    }
  }, [clearPauseTimer, startScene, status]);

  const handleRestart = useCallback(() => {
    if (status === 'title-fade' || status === 'preparing') return;
    void startScene(0, 0);
  }, [startScene, status]);

  const handleSkipToSummary = useCallback(() => {
    clearPauseTimer();
    audioRef.current?.stopVoiceoverOnly();
    audioRef.current?.fadeOutBgm(2.5);
    const summaryIdx = FILM_SCENES.length - 1;
    activeSceneIdxRef.current = summaryIdx;
    sceneElapsedRef.current = 6.0;
    setActiveSceneIndex(summaryIdx);
    setSceneElapsedSec(6.0);
    setStatus('summary');
  }, [clearPauseTimer]);

  const handleJumpToScene = useCallback(
    (targetIdx: number) => {
      if (status === 'title-fade') return;
      if (status === 'preparing' || status === 'ready') {
        void startScene(targetIdx, 0);
        return;
      }
      if (status === 'playing' || status === 'summary') {
        void startScene(targetIdx, 0);
      } else {
        clearPauseTimer();
        activeSceneIdxRef.current = targetIdx;
        sceneElapsedRef.current = 0;
        setActiveSceneIndex(targetIdx);
        setSceneElapsedSec(0);
      }
    },
    [clearPauseTimer, startScene, status]
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      audioRef.current?.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleHideControls = useCallback(() => {
    setControlsHidden((prev) => !prev);
  }, []);

  // Film shortcuts scoped while Slide 09 is mounted
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        Boolean(target?.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Escape') {
        if (controlsHidden) {
          event.preventDefault();
          event.stopPropagation();
          setControlsHidden(false);
        }
        return;
      }

      if (event.key === 'h' || event.key === 'H') {
        event.preventDefault();
        event.stopPropagation();
        handleToggleHideControls();
        return;
      }

      if (event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        handleTogglePlayPause();
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        event.stopPropagation();
        handleRestart();
        return;
      }

      if (event.key === 'm' || event.key === 'M') {
        event.preventDefault();
        event.stopPropagation();
        handleToggleMute();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [
    controlsHidden,
    handleRestart,
    handleToggleHideControls,
    handleToggleMute,
    handleTogglePlayPause,
  ]);

  // Compute dynamic overall timecode across real buffer durations
  const { totalElapsedSec, totalEstimatedSec } = useMemo(() => {
    const engine = audioRef.current;
    let totalDur = 0;
    let accumulatedBefore = 0;

    FILM_SCENES.forEach((s, idx) => {
      const dur = engine
        ? engine.getSceneTotalDurationSec(
            s.id,
            s.voLeadDelaySec,
            s.fallbackDurationSec
          )
        : s.fallbackDurationSec;
      totalDur += dur;
      if (idx < activeSceneIndex) {
        accumulatedBefore += dur;
      }
    });

    const currentDur = engine
      ? engine.getSceneTotalDurationSec(
          activeScene.id,
          activeScene.voLeadDelaySec,
          activeScene.fallbackDurationSec
        )
      : activeScene.fallbackDurationSec;

    const clampedCurrent = Math.min(currentDur, sceneElapsedSec);
    return {
      totalElapsedSec:
        status === 'summary' ? totalDur : accumulatedBefore + clampedCurrent,
      totalEstimatedSec: Math.max(1, totalDur),
    };
  }, [activeScene, activeSceneIndex, sceneElapsedSec, status]);

  const progressPct = Math.min(
    100,
    Math.max(0, (totalElapsedSec / totalEstimatedSec) * 100)
  );
  const prepPct = Math.round(
    ((loadProgress.voLoaded + (loadProgress.bgmReady ? 1 : 0)) /
      (loadProgress.voTotal + 1)) *
      100
  );

  const showSkipPill = !controlsHidden && status !== 'summary';
  const showActiveStage =
    status === 'playing' || status === 'paused' || status === 'summary';
  const showSubtitles = status === 'playing' || status === 'paused';

  return (
    <div
      aria-label="Slide 09: Kem Tràng Tiền Executive Summary Motion Film"
      onDoubleClick={() => {
        if (controlsHidden) {
          setControlsHidden(false);
        }
      }}
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#143619] select-none"
    >
      {/* TOP-RIGHT SKIP TO SUMMARY BOARD PILL (Never Collides with Scene Header Text) */}
      {showSkipPill && (
        <button
          type="button"
          onClick={handleSkipToSummary}
          aria-label="Skip to Executive Summary Board"
          className="absolute right-4 top-3.5 z-40 flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#F3C45B]/75 bg-[#0F2413]/92 px-4 text-[11.5px] font-bold text-[#FCF8D0] shadow-[0_6px_18px_rgba(0,0,0,0.42)] backdrop-blur-md transition-colors hover:border-[#F3C45B] hover:bg-[#1B4332] hover:text-[#F3C45B]"
        >
          <span>Skip to Summary Board</span>
          <FastForward className="h-3.5 w-3.5 text-[#F3C45B]" />
        </button>
      )}

      {/* STAGE 1: 1.0-SECOND TITLE FADE-IN INTRO */}
      {status === 'title-fade' ? (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#143619] px-8 text-center text-[#FAF8F2]">
          <img
            src={FILM_ASSETS.botanicalBg}
            alt=""
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative z-10 flex max-w-2xl flex-col items-center gap-4"
          >
            <img
              src={FILM_ASSETS.whiteLogoSrc}
              alt="Kem Tràng Tiền Since 1958"
              referrerPolicy="no-referrer"
              className="h-28 w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
            />
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.28em] text-[#F3C45B]">
              Slide 09 &nbsp;·&nbsp; Closing Strategic Synthesis
            </p>
            <h1 className="inline-flex items-center gap-4 rounded-2xl border border-[#F3C45B]/80 bg-gradient-to-r from-[#0C290F] via-[#18481D] to-[#0C290F] px-8 py-3 shadow-[0_12px_28px_rgba(4,14,6,0.5)]">
              <span className="font-script text-[clamp(36px,4vw,58px)] font-bold leading-none text-[#F3C45B] drop-shadow-[2px_3px_0_rgba(10,32,14,0.92)]">
                Executive
              </span>
              <span aria-hidden="true" className="h-8 w-px bg-[#F3C45B]/55" />
              <span className="font-display text-[clamp(22px,2.4vw,34px)] font-black uppercase tracking-[0.16em] text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(10,32,14,0.92)]">
                Summary
              </span>
            </h1>
            <div className="h-px w-56 bg-gradient-to-r from-transparent via-[#F3C45B] to-transparent" />
            <p className="font-script text-[clamp(22px,2vw,30px)] text-[#FCF8D0]/95">
              “Giữ trọn phong vị, lưu giữ hồn di sản” · Since 1958
            </p>
          </motion.div>
        </div>
      ) : status === 'preparing' || status === 'ready' ? (
        /* STAGE 2: AUDIO BUFFERING -> MANUAL PLAY CONTROL WHEN READY */
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#143619] px-8 text-center text-[#FAF8F2]">
          <img
            src={FILM_ASSETS.botanicalBg}
            alt=""
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 flex max-w-lg flex-col items-center gap-5 rounded-3xl border border-[#C59B27]/70 bg-[#0D2411]/92 px-10 py-9 shadow-[0_28px_64px_rgba(0,0,0,0.6)]">
            <img
              src={FILM_ASSETS.whiteLogoSrc}
              alt="Kem Tràng Tiền Since 1958"
              referrerPolicy="no-referrer"
              className="h-24 w-auto object-contain"
            />
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3C45B]">
                Slide 09 · Executive Summary Film
              </p>
              <h2 className="mt-1 font-display text-[22px] font-extrabold text-[#FAF8F2]">
                {loadProgress.ttsError
                  ? 'Voiceover Audio Unavailable'
                  : status === 'ready'
                    ? 'Film & Narration Ready'
                    : 'Synchronizing Voiceover & Orchestral Score'}
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#FAF8F2]/85">
                {loadProgress.ttsError
                  ? loadProgress.ttsError
                  : status === 'ready'
                    ? 'All 6 narrated scenes and the Bèo Dạt Mây Trôi score are buffered and ready.'
                    : `Buffering narration (${loadProgress.voLoaded}/${loadProgress.voTotal}) and Bèo Dạt Mây Trôi score…`}
              </p>
            </div>

            {loadProgress.ttsError ? (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setLoadProgress((prev) => ({ ...prev, ttsError: null }));
                    void audioRef.current
                      ?.retryVoiceoverPreparation(setLoadProgress)
                      .then((res) => {
                        if (!res.ttsError) setStatus('ready');
                      });
                  }}
                  className="cursor-pointer rounded-lg border border-[#F3C45B]/70 bg-[#1B4332] px-4 py-2 font-display text-[12.5px] font-bold text-[#FCF8D0] transition-colors hover:bg-[#285C45]"
                >
                  Retry Voiceover
                </button>
                <button
                  type="button"
                  onClick={() => void startScene(0, 0)}
                  className="cursor-pointer rounded-lg bg-[#C59B27] px-4 py-2 font-display text-[12.5px] font-extrabold text-[#143319] transition-colors hover:bg-[#F3C45B]"
                >
                  Play with Music Only
                </button>
              </div>
            ) : status === 'ready' ? (
              <div className="flex flex-col items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => void startScene(0, 0)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C59B27] via-[#E6BD4F] to-[#F3C45B] px-8 py-3 font-display text-[15px] font-black uppercase tracking-wider text-[#143319] shadow-[0_10px_28px_rgba(243,196,91,0.38)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Play className="h-4.5 w-4.5 fill-current" />
                  <span>Play Film</span>
                </button>
                <span className="text-[11.5px] font-medium text-[#FCF8D0]/65">
                  Press Play or Space to begin narration
                </span>
              </div>
            ) : (
              <div className="w-full space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1F4A26]">
                  <div
                    style={{ width: `${prepPct}%` }}
                    className="h-full bg-gradient-to-r from-[#C59B27] to-[#FCF8D0] transition-all duration-300"
                  />
                </div>
                <p className="text-[11.5px] font-semibold tabular-nums text-[#F3C45B]">
                  {prepPct}% buffered
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* STAGE 3: ACTIVE 6-SCENE MOTION GRAPHICS + NON-OVERLAPPING DEDICATED HUD FOOTER */
        <div className="flex h-full w-full flex-1 flex-col overflow-hidden">
          <div className="relative flex-1 min-h-0 w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="h-full w-full"
              >
                {activeScene.id === 'scene-1' && (
                  <FilmScene1HeritageMarket
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                  />
                )}
                {activeScene.id === 'scene-2' && (
                  <FilmScene2BrandAudit
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                  />
                )}
                {activeScene.id === 'scene-3' && (
                  <FilmScene3ProductInnovation
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                  />
                )}
                {activeScene.id === 'scene-4' && (
                  <FilmScene4StpPositioning
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                  />
                )}
                {activeScene.id === 'scene-5' && (
                  <FilmScene5ImcInvestment
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                  />
                )}
                {activeScene.id === 'scene-6' && (
                  <FilmScene6ExecutiveSummary
                    sceneElapsedSec={sceneElapsedSec}
                    controlsHidden={controlsHidden}
                    isBoardSettled={status === 'summary'}
                    onReplaySummary={handleRestart}
                    onNextSlide={onNextSlide}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DEDICATED NON-OVERLAPPING FOOTER ROW (Subtitles + Playback Dock; Zero Card Collisions) */}
          {showActiveStage && status !== 'summary' && (showSubtitles || !controlsHidden) && (
            <div className="relative z-30 flex shrink-0 flex-col items-center gap-2 border-t border-[#C59B27]/30 bg-[#0A1E0E]/96 px-4 py-2">
              {showSubtitles && (
                <p
                  aria-live="polite"
                  className="max-w-4xl text-center font-display text-[clamp(13.5px,1.08vw,16px)] font-semibold leading-snug text-[#FAF8F2]"
                >
                  {activeScene.voiceoverScript}
                </p>
              )}

              {!controlsHidden && (
                <div className="relative flex items-center gap-3 rounded-full border border-[#F3C45B]/55 bg-[#0F2413] px-4 py-1 text-[#FCF8D0] shadow-[0_6px_18px_rgba(0,0,0,0.4)]">
                  {/* Thin Progress Line Along Top of Dock */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-5 right-5 top-0 h-[2px] overflow-hidden rounded-full bg-[#FCF8D0]/15"
                  >
                    <div
                      style={{ width: `${progressPct}%` }}
                      className="h-full bg-[#F3C45B]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    aria-label={status === 'playing' ? 'Pause film' : 'Play film'}
                    title="Play / Pause (Space)"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#C59B27] text-[#143319] transition-colors hover:bg-[#F3C45B]"
                  >
                    {status === 'playing' ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart film from beginning"
                    title="Restart (R)"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#FCF8D0]/20 text-[#FCF8D0]/85 transition-colors hover:border-[#F3C45B] hover:text-[#F3C45B]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>

                  <span aria-hidden="true" className="h-4 w-px bg-[#FCF8D0]/20" />

                  <div
                    role="group"
                    aria-label="Film scenes"
                    className="flex items-center gap-1.5 px-1"
                  >
                    {FILM_SCENES.map((scene) => {
                      const isActive = activeScene.index === scene.index;
                      const isVisited = scene.index < activeSceneIndex;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => handleJumpToScene(scene.index)}
                          aria-label={`Jump to Scene ${scene.chapterCode}: ${scene.shortTitle}`}
                          title={`${scene.chapterCode} · ${scene.shortTitle}`}
                          className="group relative flex h-5 w-5 cursor-pointer items-center justify-center"
                        >
                          <span
                            className={`block rounded-full transition-all duration-200 ${
                              isActive
                                ? 'h-2.5 w-2.5 bg-[#F3C45B] ring-4 ring-[#F3C45B]/25'
                                : isVisited
                                  ? 'h-2 w-2 bg-[#C59B27]/85 group-hover:scale-125'
                                  : 'h-2 w-2 bg-[#FCF8D0]/40 group-hover:scale-125 group-hover:bg-[#FCF8D0]/80'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <span aria-hidden="true" className="h-4 w-px bg-[#FCF8D0]/20" />

                  <div className="hidden items-center gap-2 sm:flex">
                    <span className="max-w-[155px] truncate text-[12px] font-bold text-[#F3C45B]">
                      {activeScene.chapterCode} · {activeScene.shortTitle}
                    </span>
                    <span className="font-display text-[12px] font-bold tabular-nums text-[#FCF8D0]/90">
                      {formatTimecode(totalElapsedSec)} /{' '}
                      {formatTimecode(totalEstimatedSec)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    title="Mute / Unmute (M)"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#FCF8D0]/20 text-[#FCF8D0]/85 transition-colors hover:border-[#F3C45B] hover:text-[#F3C45B]"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5 text-[#B83A2D]" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleHideControls}
                    aria-label="Hide controls for clean screen recording"
                    title="Hide Controls (H)"
                    className="flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-[#FCF8D0]/25 px-3 text-[11.5px] font-bold text-[#FCF8D0] transition-colors hover:border-[#F3C45B] hover:text-[#F3C45B]"
                  >
                    <EyeOff className="h-3 w-3" />
                    <span>Hide Controls</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* INVISIBLE BOTTOM-EDGE WAKE STRIP WHEN CONTROLS ARE HIDDEN */}
      {controlsHidden && (
        <div
          aria-hidden="true"
          onMouseEnter={() => setControlsHidden(false)}
          className="fixed inset-x-0 bottom-0 z-50 h-16"
        />
      )}
    </div>
  );
}
