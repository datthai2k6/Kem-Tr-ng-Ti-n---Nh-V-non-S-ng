import { useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { RotateCw, Images, FileText } from 'lucide-react';
import {
  SLIDE_15_DATA,
  type Phase2FlipCardData,
  type RichTextSegment,
} from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface Slide15ImcPhase2Props {
  flippedCards: [boolean, boolean, boolean, boolean, boolean];
  onToggleCard: (slotIndex: 0 | 1 | 2 | 3 | 4) => void;
  onFlipAll: () => void;
  onResetAll: () => void;
}

function RichSegmentText({
  segments,
  highlightClass,
  baseClass,
}: {
  segments: RichTextSegment[];
  highlightClass: string;
  baseClass: string;
}) {
  return (
    <span>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <strong key={idx} className={highlightClass}>
            {seg.text}
          </strong>
        ) : (
          <span key={idx} className={baseClass}>
            {seg.text}
          </span>
        )
      )}
    </span>
  );
}

function FlipImageWithFallback({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  className: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16421B] via-[#0F2F13] to-[#0A1F0D] p-4 text-center">
        <Images className="mb-2 h-8 w-8 text-[#F3C45B]" aria-hidden="true" />
        <p className="font-display text-sm font-bold text-[#FCF8D0]">{caption}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

function KeyHookStackedFlipCard({
  card,
  isFlipped,
  onToggle,
}: {
  card: Phase2FlipCardData;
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
      aria-label={`${card.title}. ${isFlipped ? 'Showing campaign visual. Press to view copy.' : 'Showing details. Press to view campaign visual.'}`}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className="group relative h-full min-h-0 cursor-pointer select-none [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
    >
      <div
        className={`relative grid h-full grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT FACE: ROYAL EMERALD & GOLD KEY HOOK COPY */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 flex-col justify-center gap-[clamp(5px,0.62vh,9px)] overflow-hidden rounded-2xl border-2 border-[#F3C45B] bg-gradient-to-br from-[#16431B] via-[#1B4E20] to-[#0D2B10] px-[clamp(16px,1.45vw,24px)] py-[clamp(10px,1.1vh,16px)] shadow-[0_10px_24px_rgba(4,16,6,0.38)] [backface-visibility:hidden] transition-transform duration-150 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[clamp(10.5px,min(0.86vw,1.45vh),12.5px)] font-black uppercase tracking-[0.14em] text-[#F3C45B]">
              {card.kicker}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-display text-[clamp(10.5px,min(0.86vw,1.45vh),12.5px)] font-extrabold text-[#FCF8D0]/85 transition-colors group-hover:text-[#F3C45B]">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Visual</span>
            </span>
          </div>

          <h3 className="font-display text-[clamp(16px,min(1.36vw,2.28vh),22px)] font-black leading-[1.18] tracking-tight text-[#FCF8D0] drop-shadow-[1px_2px_0_rgba(8,22,10,0.88)]">
            {card.title}
          </h3>

          <p className="text-[clamp(13.8px,min(1.1vw,1.84vh),17.4px)] leading-[1.36] text-[#EBF3DF]">
            <RichSegmentText
              segments={card.segments}
              highlightClass="font-extrabold text-[#F3C45B]"
              baseClass="font-medium text-[#EBF3DF]"
            />
          </p>
        </article>

        {/* BACK FACE: EDGE-TO-EDGE 16:9 CAMPAIGN VISUAL + EMERALD CAPTION PANEL */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 items-stretch overflow-hidden rounded-2xl border-2 border-[#F3C45B] bg-[#0D2810] shadow-[0_12px_28px_rgba(4,16,6,0.44)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="relative h-full aspect-video max-w-[60%] shrink-0 overflow-hidden bg-[#0D2810]">
            <FlipImageWithFallback
              src={card.imageSrc}
              alt={card.imageAlt}
              caption={card.visualCaption}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="flex flex-1 min-w-0 flex-col justify-between border-l border-[#F3C45B]/40 bg-gradient-to-br from-[#16421B] to-[#0C260F] px-[clamp(12px,1.1vw,18px)] py-[clamp(8px,0.95vh,14px)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[clamp(9.5px,0.78vw,11.5px)] font-black uppercase tracking-[0.13em] text-[#F3C45B]">
                Hero Visual
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-display text-[clamp(10.5px,0.82vw,12px)] font-extrabold text-[#FCF8D0]/85">
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                <span>Details</span>
              </span>
            </div>

            <div className="my-auto flex flex-col gap-1">
              <h3 className="font-display text-[clamp(14px,min(1.16vw,1.94vh),18.5px)] font-black leading-[1.18] text-[#FCF8D0]">
                {card.title}
              </h3>
              <p className="text-[clamp(11.8px,min(0.94vw,1.56vh),14.5px)] font-medium leading-[1.32] text-[#EBF3DF]/90">
                {card.visualCaption}
              </p>
            </div>

            <span className="font-display text-[clamp(10px,0.78vw,11.5px)] font-bold text-[#F3C45B]">
              Click card to flip back
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}

function SupportingFlipRowCard({
  card,
  isFlipped,
  onToggle,
}: {
  card: Phase2FlipCardData;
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
      aria-label={`${card.title}. ${isFlipped ? 'Showing campaign visual. Press to view copy.' : 'Showing details. Press to view campaign visual.'}`}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className="group relative h-full min-h-0 cursor-pointer select-none [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
    >
      <div
        className={`relative grid h-full grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT FACE: LARGE SCANNABLE HERITAGE PARCHMENT COPY */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 flex-col justify-center gap-[clamp(6px,0.75vh,10px)] overflow-hidden rounded-2xl border border-[#C6BBA6] bg-[#F5EFE4] px-[clamp(18px,1.55vw,26px)] py-[clamp(12px,1.25vh,18px)] shadow-[0_8px_22px_rgba(6,18,8,0.26)] [backface-visibility:hidden] transition-transform duration-150 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-display text-[clamp(11px,min(0.88vw,1.48vh),13px)] font-black uppercase tracking-[0.13em] text-[#8A5A1E]">
              {card.kicker}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-display text-[clamp(11px,min(0.88vw,1.48vh),13px)] font-extrabold text-[#3C7424] transition-colors group-hover:text-[#18441C]">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Visual</span>
            </span>
          </div>

          <h3 className="font-display text-[clamp(18px,min(1.48vw,2.48vh),24px)] font-black leading-[1.18] tracking-tight text-[#18441C]">
            {card.title}
          </h3>

          <p className="text-[clamp(14.5px,min(1.18vw,1.98vh),18.5px)] leading-[1.38] text-[#2C3326]">
            <RichSegmentText
              segments={card.segments}
              highlightClass="font-extrabold text-[#18441C]"
              baseClass="font-medium text-[#2C3326]"
            />
          </p>
        </article>

        {/* BACK FACE: EDGE-TO-EDGE 16:9 CAMPAIGN VISUAL + EMERALD CAPTION PANEL */}
        <article className="col-start-1 row-start-1 flex h-full min-h-0 items-stretch overflow-hidden rounded-2xl border-2 border-[#F3C45B] bg-[#0D2810] shadow-[0_12px_28px_rgba(4,16,6,0.44)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="relative h-full aspect-video max-w-[60%] shrink-0 overflow-hidden bg-[#0D2810]">
            <FlipImageWithFallback
              src={card.imageSrc}
              alt={card.imageAlt}
              caption={card.visualCaption}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="flex flex-1 min-w-0 flex-col justify-between border-l border-[#F3C45B]/40 bg-gradient-to-br from-[#16421B] to-[#0C260F] px-[clamp(14px,1.25vw,22px)] py-[clamp(10px,1.15vh,16px)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[clamp(10px,0.82vw,12px)] font-black uppercase tracking-[0.13em] text-[#F3C45B]">
                Campaign Visual
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-display text-[clamp(11px,0.84vw,12.5px)] font-extrabold text-[#FCF8D0]/85">
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                <span>Details</span>
              </span>
            </div>

            <div className="my-auto flex flex-col gap-1.5">
              <h3 className="font-display text-[clamp(15.5px,min(1.26vw,2.12vh),20px)] font-black leading-[1.2] text-[#FCF8D0]">
                {card.title}
              </h3>
              <p className="text-[clamp(12.5px,min(0.98vw,1.64vh),15px)] font-medium leading-[1.35] text-[#EBF3DF]/90">
                {card.visualCaption}
              </p>
            </div>

            <span className="font-display text-[clamp(10.5px,0.82vw,12px)] font-bold text-[#F3C45B]">
              Click card to flip back
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}

export function Slide15ImcPhase2({
  flippedCards,
  onToggleCard,
  onFlipAll,
  onResetAll,
}: Slide15ImcPhase2Props) {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    botanicalBgSrc,
    objectivesHeading,
    keyHooksHeading,
    supportingHeading,
    smartObjectives,
    keyHooks,
    supportingActivities,
  } = SLIDE_15_DATA;

  const allFlipped = flippedCards.every(Boolean);

  return (
    <div className="relative z-10 flex h-full w-full flex-col gap-[clamp(8px,0.95vh,13px)] px-[clamp(18px,1.7vw,32px)] pt-[clamp(10px,1.05vh,14px)] pb-[clamp(10px,1.05vh,14px)]">
      {/* FULL-BLEED BOTANICAL EMERALD BACKDROP (Continuous with Slides 07.1 & 07.2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={botanicalBgSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/48 via-[#123819]/26 to-[#071A0A]/54" />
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
              className="h-[clamp(42px,4.9vh,58px)] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
            />
            <div className="h-[clamp(30px,3.6vh,42px)] w-px bg-[#FCF8D0]/45" />
            <div className="flex flex-col text-[clamp(12px,0.88vw,15px)] font-extrabold leading-[1.15] tracking-wide text-white">
              <span className="text-[#FCF8D0] tabular-nums">07</span>
              <span>IMC</span>
            </div>
          </div>

          <h1 className="flex-1 min-w-0 font-display text-[clamp(18px,min(1.66vw,2.8vh),27px)] font-black leading-[1.14] tracking-tight drop-shadow-[2px_2px_0_rgba(10,32,14,0.92)] text-balance">
            <span className="text-[#F3C45B]">{actionTitlePrefix}</span>{' '}
            <span className="text-[#FCF8D0]">{actionTitleBody}</span>
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={allFlipped ? onResetAll : onFlipAll}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#F3C45B]/75 bg-[#123716]/90 px-4 py-1.5 font-display text-[clamp(11.5px,0.9vw,13.5px)] font-extrabold text-[#FCF8D0] shadow-[0_4px_12px_rgba(6,18,8,0.3)] transition-colors hover:bg-[#1B4E20] hover:text-[#F3C45B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
          >
            {allFlipped ? (
              <>
                <FileText className="h-3.5 w-3.5 text-[#F3C45B]" aria-hidden="true" />
                <span>Show All Copy</span>
              </>
            ) : (
              <>
                <Images className="h-3.5 w-3.5 text-[#F3C45B]" aria-hidden="true" />
                <span>Flip All Visuals</span>
              </>
            )}
          </button>

          <div className="shrink-0 whitespace-nowrap text-[clamp(12px,0.86vw,13.5px)] font-bold tracking-wide text-[#FCF8D0]/85">
            <span>Slide 3 of 4</span>
            <span aria-hidden="true" className="mx-1.5 text-[#F3C45B]">
              ·
            </span>
            <span className="text-[#F3C45B]">Engage</span>
          </div>
        </div>
      </motion.header>

      {/* OPTION B FULL-SCREEN 16:9 TWO-COLUMN WORKSPACE (44fr LEFT | 56fr RIGHT) */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 0.05, ease: EASE }}
        aria-label="Phase 2 Engage Objectives, Dual Key Hooks and Supporting Activities"
        className="relative z-10 grid flex-1 min-h-0 grid-cols-[44fr_56fr] gap-[clamp(14px,1.45vw,24px)]"
      >
        {/* LEFT COLUMN (44fr): 3 COMPACT SMART OBJECTIVES + 2 STACKED KEY HOOK FLIP CARDS */}
        <div className="flex min-h-0 flex-col gap-[clamp(9px,1vh,14px)]">
          {/* Top-Left: SMART Objectives */}
          <div className="flex shrink-0 flex-col gap-[clamp(5px,0.6vh,8px)]">
            <div className="flex items-center gap-3">
              <h2 className="shrink-0 whitespace-nowrap font-display text-[clamp(11.5px,min(0.95vw,1.6vh),14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B]">
                {objectivesHeading}
              </h2>
              <div className="h-px flex-1 bg-[#F3C45B]/45" />
            </div>

            <div className="flex flex-col gap-[clamp(6px,0.68vh,9px)]">
              {smartObjectives.map((obj) => (
                <article
                  key={obj.id}
                  className="flex items-stretch overflow-hidden rounded-xl border border-[#C6BBA6] bg-[#F5EFE4] shadow-[0_6px_16px_rgba(6,18,8,0.24)]"
                >
                  <div className="flex w-[clamp(108px,9.6vw,148px)] shrink-0 flex-col items-center justify-center bg-[#163F1A] px-2.5 py-[clamp(6px,0.72vh,10px)] text-center">
                    <span className="font-display text-[clamp(18px,min(1.65vw,2.75vh),26px)] font-black leading-none tracking-tight text-[#F3C45B] tabular-nums">
                      {obj.primaryMetric}
                    </span>
                    <span className="mt-1 font-display text-[clamp(10px,min(0.8vw,1.34vh),12px)] font-bold uppercase tracking-wide text-[#FCF8D0] tabular-nums">
                      {obj.secondaryMetric}
                    </span>
                  </div>

                  <div className="flex flex-1 min-w-0 items-center px-[clamp(12px,1.05vw,17px)] py-[clamp(6px,0.72vh,10px)]">
                    <p className="text-[clamp(13.5px,min(1.06vw,1.78vh),16.8px)] leading-[1.32] text-[#2C3326]">
                      <RichSegmentText
                        segments={obj.segments}
                        highlightClass="font-extrabold text-[#18441C]"
                        baseClass="font-medium text-[#2C3326]"
                      />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom-Left: Dual Key Hooks Stacked Flip Grid */}
          <div className="flex flex-1 min-h-0 flex-col gap-[clamp(5px,0.6vh,8px)]">
            <div className="flex shrink-0 items-center gap-3">
              <h2 className="shrink-0 whitespace-nowrap font-display text-[clamp(11.5px,min(0.95vw,1.6vh),14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B]">
                {keyHooksHeading}
              </h2>
              <div className="h-px flex-1 bg-[#F3C45B]/45" />
            </div>

            <div className="grid flex-1 min-h-0 grid-rows-2 gap-[clamp(8px,0.92vh,12px)]">
              {keyHooks.map((hook) => (
                <KeyHookStackedFlipCard
                  key={hook.id}
                  card={hook}
                  isFlipped={flippedCards[hook.slotIndex]}
                  onToggle={() => onToggleCard(hook.slotIndex)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (56fr): 3 HORIZONTAL SUPPORTING ACTIVITY FLIP CARDS */}
        <div className="flex min-h-0 flex-col gap-[clamp(5px,0.6vh,8px)]">
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 whitespace-nowrap font-display text-[clamp(11.5px,min(0.95vw,1.6vh),14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B]">
              {supportingHeading}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/45" />
          </div>

          <div className="grid flex-1 min-h-0 grid-rows-3 gap-[clamp(9px,1.05vh,14px)]">
            {supportingActivities.map((activity) => (
              <SupportingFlipRowCard
                key={activity.id}
                card={activity}
                isFlipped={flippedCards[activity.slotIndex]}
                onToggle={() => onToggleCard(activity.slotIndex)}
              />
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
