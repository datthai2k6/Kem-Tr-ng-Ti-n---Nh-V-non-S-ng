import type { KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import {
  SLIDE_12_DATA,
  type StrategicShiftRowData,
} from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

const BACKDROP_OPACITY_CLASSES = [
  'opacity-0',
  'opacity-30',
  'opacity-55',
  'opacity-80',
  'opacity-100',
] as const;

export interface Slide12StrategicApproachProps {
  flippedRows: [boolean, boolean, boolean, boolean];
  isGtbFlipped: boolean;
  onToggleRow: (index: 0 | 1 | 2 | 3) => void;
  onToggleGtb: () => void;
  onFlipAll: () => void;
  onResetAll: () => void;
}

function BrandShiftFlipBar({
  row,
  isFlipped,
  onToggle,
}: {
  row: StrategicShiftRowData;
  isFlipped: boolean;
  onToggle: () => void;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onToggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${row.dimension}: ${isFlipped ? row.desiredStageTitle : row.currentStageTitle}. Click to flip.`}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className="group relative shrink-0 cursor-pointer select-none [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
    >
      <div
        className={`relative grid grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateX(180deg)]' : ''
        }`}
      >
        {/* FRONT FACE: CURRENT STAGE (Heritage Parchment) */}
        <article className="col-start-1 row-start-1 flex min-h-[clamp(84px,10.5vh,114px)] items-stretch overflow-hidden rounded-2xl border border-[#C6BBA6] bg-[#F5EFE4] shadow-[0_8px_20px_rgba(12,24,12,0.24)] [backface-visibility:hidden] transition-transform duration-150 group-hover:-translate-y-0.5">
          <div className="flex w-[clamp(130px,12.5vw,185px)] shrink-0 flex-col items-center justify-center border-r border-[#D9D2C4] bg-[#E8DEC8] px-3 py-[clamp(10px,1.2vh,15px)] text-center">
            <span className="font-display text-[clamp(14px,min(1.18vw,2vh),17.5px)] font-black uppercase tracking-wider text-[#B4432C]">
              CURRENT
            </span>
            <span className="mt-0.5 text-[clamp(11px,0.88vw,13.5px)] font-bold uppercase tracking-wide text-[#5D6556]">
              Master Brand
            </span>
          </div>

          <div className="flex flex-1 min-w-0 items-center justify-between gap-4 px-[clamp(18px,1.6vw,26px)] py-[clamp(10px,1.25vh,16px)]">
            <p className="text-[clamp(15px,min(1.22vw,2.1vh),18.5px)] font-medium leading-[1.4] text-[#1F2419]">
              {row.currentCopy}
            </p>
            <span className="hidden sm:inline-block shrink-0 whitespace-nowrap text-[clamp(11px,0.84vw,13px)] font-bold tracking-wide text-[#736B5D]">
              ↻ Flip
            </span>
          </div>
        </article>

        {/* BACK FACE: DESIRED STAGE (Emerald & Gold) */}
        <article className="col-start-1 row-start-1 flex min-h-[clamp(84px,10.5vh,114px)] items-stretch overflow-hidden rounded-2xl border-2 border-[#3C7424] bg-[#F2F7EE] shadow-[0_12px_26px_rgba(6,22,8,0.38)] [backface-visibility:hidden] [transform:rotateX(180deg)]">
          <div className="flex w-[clamp(130px,12.5vw,185px)] shrink-0 flex-col items-center justify-center bg-[#3C7424] px-3 py-[clamp(10px,1.2vh,15px)] text-center">
            <span className="font-display text-[clamp(14px,min(1.18vw,2vh),17.5px)] font-black uppercase tracking-wider text-[#FCF8D0]">
              DESIRED
            </span>
            <span className="mt-0.5 text-[clamp(11px,0.88vw,13.5px)] font-bold uppercase tracking-wide text-[#F3C45B]">
              Master Brand
            </span>
          </div>

          <div className="flex flex-1 min-w-0 items-center justify-between gap-4 px-[clamp(18px,1.6vw,26px)] py-[clamp(10px,1.25vh,16px)]">
            <p className="text-[clamp(15px,min(1.22vw,2.1vh),18.5px)] font-semibold leading-[1.4] text-[#1F2419]">
              {row.desiredCopy}
            </p>
            <span className="hidden sm:inline-block shrink-0 whitespace-nowrap text-[clamp(11px,0.84vw,13px)] font-bold tracking-wide text-[#3C7424]/80">
              ↻ Current
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}

function ConsumerShiftFlipCard({
  row,
  isFlipped,
  onToggle,
}: {
  row: StrategicShiftRowData;
  isFlipped: boolean;
  onToggle: () => void;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onToggle();
    }
  };

  // Ensure clean single quotes for THINK, and clean text for FEEL/DO
  const rawCurrent = row.currentCopy.replace(/^"+|"+$/g, '').trim();
  const rawDesired = row.desiredCopy.replace(/^"+|"+$/g, '').trim();
  const currentQuote = row.dimension === 'THINK' ? `"${rawCurrent}"` : rawCurrent;
  const desiredQuote = row.dimension === 'THINK' ? `"${rawDesired}"` : rawDesired;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${row.dimension}: ${isFlipped ? row.desiredStageTitle : row.currentStageTitle}. Click to flip.`}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className="group relative h-full min-h-0 cursor-pointer select-none [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
    >
      <div
        className={`relative grid h-full grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT FACE: CURRENT STAGE (Heritage Parchment + Mascot filling card height + Quote) */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 items-center overflow-hidden rounded-2xl border border-[#C6BBA6] bg-[#F5EFE4] px-[clamp(10px,1vw,16px)] py-[clamp(6px,0.75vh,10px)] shadow-[0_8px_20px_rgba(12,24,12,0.22)] [backface-visibility:hidden] transition-transform duration-150 group-hover:-translate-y-0.5">
          {/* Left: Sad Mascot Sticker filling card height (cropped transparent left/right padding) */}
          {row.currentMascotSrc && (
            <div className="flex h-full w-[clamp(138px,11.2vw,196px)] shrink-0 items-center justify-start">
              <img
                src={row.currentMascotSrc}
                alt={row.mascotAlt ?? 'Mascot Current'}
                referrerPolicy="no-referrer"
                className="-ml-[28%] h-[108%] w-auto max-w-none object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-[1.04]"
              />
            </div>
          )}

          {/* Right: Dimension Header + Quote + Flip Cue */}
          <div className="flex flex-1 min-w-0 h-full flex-col justify-between pl-[clamp(6px,0.75vw,12px)] pr-1.5 py-1.5">
            <div className="flex flex-1 flex-col justify-center gap-[clamp(5px,0.7vh,9px)]">
              <h3 className="whitespace-nowrap font-display text-[clamp(13px,min(1.04vw,1.8vh),16.5px)] font-black uppercase tracking-wider text-[#B4432C]">
                {row.dimension} · CURRENT STAGE
              </h3>
              <p className="text-[clamp(14px,min(1.08vw,1.82vh),16.8px)] font-medium leading-[1.42] text-[#1F2419]">
                {currentQuote}
              </p>
            </div>
            <div className="flex shrink-0 items-center justify-end text-[clamp(10.5px,0.78vw,12px)] font-bold tracking-wide text-[#736B5D]">
              <span>↻ Flip to Desired</span>
            </div>
          </div>
        </article>

        {/* BACK FACE: DESIRED STAGE (Emerald & Gold + Happy Mascot filling card height + Quote) */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 items-center overflow-hidden rounded-2xl border-2 border-[#F3C45B]/85 bg-gradient-to-br from-[#18441C] to-[#0D2A11] px-[clamp(10px,1vw,16px)] py-[clamp(6px,0.75vh,10px)] shadow-[0_12px_26px_rgba(6,22,8,0.42)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {/* Left: Happy Mascot Sticker filling card height (cropped transparent left/right padding) */}
          {row.desiredMascotSrc && (
            <div className="flex h-full w-[clamp(138px,11.2vw,196px)] shrink-0 items-center justify-start">
              <img
                src={row.desiredMascotSrc}
                alt={row.mascotAlt ?? 'Mascot Desired'}
                referrerPolicy="no-referrer"
                className="-ml-[28%] h-[108%] w-auto max-w-none object-contain drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-[1.04]"
              />
            </div>
          )}

          {/* Right: Dimension Header + Quote + Flip Cue */}
          <div className="flex flex-1 min-w-0 h-full flex-col justify-between pl-[clamp(6px,0.75vw,12px)] pr-1.5 py-1.5">
            <div className="flex flex-1 flex-col justify-center gap-[clamp(5px,0.7vh,9px)]">
              <h3 className="whitespace-nowrap font-display text-[clamp(13px,min(1.04vw,1.8vh),16.5px)] font-black uppercase tracking-wider text-[#F3C45B]">
                {row.dimension} · DESIRED STAGE
              </h3>
              <p className="text-[clamp(14px,min(1.08vw,1.82vh),16.8px)] font-bold leading-[1.42] text-[#FCF8D0]">
                {desiredQuote}
              </p>
            </div>
            <div className="flex shrink-0 items-center justify-end text-[clamp(10.5px,0.78vw,12px)] font-bold tracking-wide text-[#FCF8D0]/85">
              <span>↻ Back to Current</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export function Slide12StrategicApproach({
  flippedRows,
  isGtbFlipped,
  onToggleRow,
  onToggleGtb,
  onFlipAll,
  onResetAll,
}: Slide12StrategicApproachProps) {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    botanicalBgSrc,
    topLayerLabel,
    middleLayerLabel,
    bottomLayerLabel,
    brandShiftRow,
    consumerShiftRows,
    getToByPromptTitle,
    getToByPillars,
  } = SLIDE_12_DATA;

  const flippedCount = flippedRows.filter(Boolean).length;
  const backdropStepIndex =
    flippedCount === 0 && isGtbFlipped
      ? 2
      : (Math.min(4, flippedCount) as 0 | 1 | 2 | 3 | 4);
  const allTransformed = flippedCount === 4 && isGtbFlipped;

  const handleGtbKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onToggleGtb();
    }
  };

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,1vh,14px)] px-[clamp(18px,1.8vw,34px)] pt-[clamp(10px,1.15vh,16px)] pb-[clamp(10px,1.2vh,18px)]">
      {/* LAYER 0 BACKDROP (Current Stage Mood: Muted Heritage Hanoi Wash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-[#3C4B33]/38 via-[#556B47]/16 to-[#253120]/48"
      />

      {/* LAYER 1 BACKDROP (Desired Stage Mood: Progressive Botanical Emerald Cross-Fade) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700 ease-out ${BACKDROP_OPACITY_CLASSES[backdropStepIndex]}`}
      >
        <img
          src={botanicalBgSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/42 via-[#123819]/20 to-[#071A0A]/48" />
      </div>

      {/* UNIFIED TOP ACTION HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center justify-between gap-4"
      >
        <div className="flex flex-1 min-w-0 items-center gap-4">
          <div className="flex shrink-0 items-center gap-3">
            <img
              src={headerLogoSrc}
              alt={headerLogoAlt}
              referrerPolicy="no-referrer"
              className="h-[clamp(44px,5.2vh,62px)] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
            />
            <div className="hidden sm:block h-[clamp(32px,3.8vh,44px)] w-px bg-[#FCF8D0]/45" />
            <div className="hidden sm:flex flex-col text-[clamp(12px,0.88vw,15px)] font-extrabold leading-[1.15] tracking-wide text-white">
              <span className="text-[#FCF8D0] tabular-nums">06</span>
              <span>APPROACH</span>
            </div>
          </div>

          <h1 className="flex-1 min-w-0 font-display text-[clamp(18px,min(1.66vw,2.9vh),28px)] font-black leading-[1.14] tracking-tight drop-shadow-[2px_2px_0_rgba(10,32,14,0.92)] text-balance">
            <span className="text-[#F3C45B]">{actionTitlePrefix}</span>{' '}
            <span className="text-[#FCF8D0]">{actionTitleBody}</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            if (allTransformed) {
              onResetAll();
            } else {
              onFlipAll();
            }
          }}
          className="hidden lg:inline-block shrink-0 whitespace-nowrap text-[13px] font-bold text-[#FCF8D0]/90 underline decoration-[#F3C45B]/75 underline-offset-4 transition-colors hover:text-[#F3C45B] focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
        >
          {allTransformed ? 'Reset Current' : 'Reveal All'}
        </button>
      </motion.header>

      {/* THREE-BAND TRANSFORMATION ARCHITECTURE (Optimized for Full Screen Presentation) */}
      <div className="relative z-10 flex flex-1 min-h-0 flex-col justify-center gap-[clamp(10px,1.5vh,20px)]">
        {/* 1. TOP LAYER — BRAND SHIFT */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.04, ease: EASE }}
          aria-label="Top Layer Brand Shift"
          className="flex shrink-0 flex-col gap-[clamp(4px,0.5vh,6px)]"
        >
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 font-display text-[clamp(12px,0.94vw,14.5px)] font-black uppercase tracking-[0.14em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.88)]">
              {topLayerLabel}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/45" />
          </div>

          <BrandShiftFlipBar
            row={brandShiftRow}
            isFlipped={flippedRows[0]}
            onToggle={() => onToggleRow(0)}
          />
        </motion.section>

        {/* 2. MIDDLE LAYER — CONSUMER SHIFT (3 SIDE-BY-SIDE MASCOT + SPEECH CARDS) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: EASE }}
          aria-label="Middle Layer Consumer Shift"
          className="flex shrink-0 flex-col gap-[clamp(4px,0.5vh,6px)]"
        >
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 font-display text-[clamp(12px,0.94vw,14.5px)] font-black uppercase tracking-[0.14em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.88)]">
              {middleLayerLabel}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/45" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(10px,1.2vw,18px)] h-[clamp(260px,34.5vh,365px)]">
            {consumerShiftRows.map((row, idx) => (
              <ConsumerShiftFlipCard
                key={row.id}
                row={row}
                isFlipped={flippedRows[(idx + 1) as 1 | 2 | 3]}
                onToggle={() => onToggleRow((idx + 1) as 1 | 2 | 3)}
              />
            ))}
          </div>
        </motion.section>

        {/* 3. BOTTOM LAYER — JTBD STATEMENT COVER -> GET – TO – BY STATEMENT */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.12, ease: EASE }}
          aria-label="Bottom Layer Get To By Statement"
          className="flex shrink-0 min-h-0 flex-col gap-[clamp(4px,0.5vh,6px)]"
        >
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 font-display text-[clamp(11.5px,0.9vw,14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.88)]">
              {bottomLayerLabel}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/45" />
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-pressed={isGtbFlipped}
            aria-label={
              isGtbFlipped
                ? 'Get To By Statement revealed. Click to view JTBD Statement cover.'
                : 'JTBD Statement cover. Click or advance pointer to reveal Get To By Statement.'
            }
            onClick={onToggleGtb}
            onKeyDown={handleGtbKeyDown}
            className="group relative shrink-0 cursor-pointer select-none [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
          >
            <div
              className={`relative grid grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
                isGtbFlipped ? '[transform:rotateX(180deg)]' : ''
              }`}
            >
              {/* FRONT COVER: CLEAN "JTBD Statement" */}
              <article className="col-start-1 row-start-1 flex min-h-[clamp(60px,7.5vh,80px)] items-center justify-center rounded-2xl border border-[#C6BBA6] bg-[#EFE7D6] px-8 py-2.5 shadow-[0_8px_18px_rgba(12,24,12,0.22)] [backface-visibility:hidden] transition-transform duration-150 group-hover:-translate-y-0.5">
                <h3 className="font-display text-[clamp(21px,min(1.9vw,3.2vh),29px)] font-black tracking-wide text-[#8A5A1E]">
                  {getToByPromptTitle}
                </h3>
              </article>

              {/* BACK FACE: FULL 3-COLUMN CREAM & AMBER-GOLD GET – TO – BY SPOTLIGHT */}
              <article className="col-start-1 row-start-1 grid min-h-[clamp(132px,18vh,190px)] grid-cols-1 md:grid-cols-[minmax(0,22fr)_minmax(0,39fr)_minmax(0,39fr)] divide-y md:divide-y-0 md:divide-x divide-[#D99B26]/45 rounded-2xl border-2 border-[#D99B26] bg-[#FCF8D0] shadow-[0_10px_24px_rgba(6,18,8,0.36)] [backface-visibility:hidden] [transform:rotateX(180deg)]">
                {getToByPillars.map((pillar) => (
                  <div
                    key={pillar.key}
                    className="flex flex-col justify-center gap-[clamp(4px,0.55vh,7px)] px-[clamp(18px,1.5vw,24px)] py-[clamp(12px,1.4vh,18px)]"
                  >
                    <h3 className="font-display text-[clamp(14px,min(1.15vw,2vh),18.5px)] font-black uppercase tracking-wider text-[#8A5A1E]">
                      {pillar.label}
                    </h3>
                    <p
                      className={`leading-[1.38] ${
                        pillar.key === 'GET'
                          ? 'font-display text-[clamp(18px,min(1.5vw,2.55vh),24px)] font-black text-[#1F2419]'
                          : 'text-[clamp(15.5px,min(1.22vw,2.05vh),19px)] font-semibold text-[#2C3326]'
                      }`}
                    >
                      {pillar.copy}
                    </p>
                  </div>
                ))}
              </article>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
