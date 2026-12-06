import { useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { SLIDE_11_DATA, type RichTextSegment } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

function RichVerbatimCopy({
  segments,
  highlightClass = 'font-extrabold text-[#1F2419]',
  bodyClass = 'font-medium text-[#2C3326]',
  className,
}: {
  segments: RichTextSegment[];
  highlightClass?: string;
  bodyClass?: string;
  className: string;
}) {
  return (
    <p className={className}>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <strong key={idx} className={highlightClass}>
            {seg.text}
          </strong>
        ) : (
          <span key={idx} className={bodyClass}>
            {seg.text}
          </span>
        )
      )}
    </p>
  );
}

export interface Slide11BrandPositioningProps {
  isFlipped?: boolean;
  onToggleFlip?: () => void;
}

export function Slide11BrandPositioning({
  isFlipped: controlledFlipped,
  onToggleFlip,
}: Slide11BrandPositioningProps = {}) {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const isFlipped = controlledFlipped ?? internalFlipped;

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    bgImageSrc,
    partA,
    partB,
  } = SLIDE_11_DATA;

  const { flipCard, mantra } = partA;

  const toggleFlip = () => {
    if (onToggleFlip) {
      onToggleFlip();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      toggleFlip();
    }
  };

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(6px,0.75vh,10px)] px-[clamp(18px,1.8vw,34px)] pt-[clamp(10px,1.15vh,16px)] pb-[clamp(10px,1.25vh,18px)]">
      {/* FULL-BLEED BOTANICAL GREEN ARTWORK BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src={bgImageSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/42 via-[#123819]/22 to-[#071A0A]/48" />
      </div>

      {/* UNIFIED TOP ACTION TITLE HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center gap-4"
      >
        <div className="flex shrink-0 items-center gap-3">
          <img
            src={headerLogoSrc}
            alt={headerLogoAlt}
            referrerPolicy="no-referrer"
            className="h-[clamp(44px,5.2vh,62px)] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
          />
          <div className="hidden sm:block h-[clamp(32px,3.8vh,44px)] w-px bg-[#FCF8D0]/45" />
          <div className="hidden sm:flex flex-col text-[clamp(12px,0.88vw,15px)] font-extrabold leading-[1.15] tracking-wide text-white">
            <span className="text-[#FCF8D0] tabular-nums">05</span>
            <span>STP</span>
          </div>
        </div>

        <h1 className="flex-1 min-w-0 font-display text-[clamp(18px,min(1.75vw,3.1vh),29px)] font-black leading-[1.14] tracking-tight drop-shadow-[2px_2px_0_rgba(10,32,14,0.92)] text-balance">
          <span className="text-[#F3C45B]">{actionTitlePrefix}</span>{' '}
          <span className="text-[#FCF8D0]">{actionTitleBody}</span>
        </h1>
      </motion.header>

      {/* BODY: TWO-COLUMN ASYMMETRIC ARCHITECTURE (60fr TWO-CARD PART A | 40fr HUGGED PART B) */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)] gap-[clamp(14px,1.5vw,26px)] items-stretch">
        {/* LEFT COLUMN: PART A — EXACTLY TWO CARDS */}
        <motion.section
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
          aria-label="Part A Master Brand Kem Tràng Tiền"
          className="flex min-h-0 flex-col justify-between gap-[clamp(10px,1.25vh,16px)]"
        >
          {/* Part A Editorial Label Bar */}
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 font-display text-[clamp(11.5px,0.92vw,14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.9)]">
              {partA.sectionLabel}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/40" />
          </div>

          {/* CARD 1: 3D CLICK-TO-FLIP (Front: Full-Sentence POPs vs PODs | Back: Master Brand Positioning Statement) */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? `${flipCard.backRibbonTitle} — ${flipCard.backCue}`
                : `${flipCard.frontRibbonTitle} — ${flipCard.frontCue}`
            }
            onClick={toggleFlip}
            onKeyDown={handleKeyDown}
            className="group relative flex-[57] min-h-0 cursor-pointer select-none pt-[clamp(12px,1.3vh,16px)] [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCF8D0]"
          >
            <div
              className={`relative grid h-full grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
                isFlipped ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* CARD 1 FRONT: 1. POINTS-OF-PARITY vs. POINTS-OF-DIFFERENCE (Full Sentences) */}
              <article className="col-start-1 row-start-1 flex h-full flex-col [backface-visibility:hidden]">
                <div className="relative z-10 ml-[clamp(14px,1.15vw,20px)] -mb-[clamp(12px,1.3vh,16px)] inline-flex self-start rounded-md border border-[#FCF8D0]/30 bg-[#3C7424] px-[clamp(13px,1.15vw,20px)] py-[clamp(4.5px,0.52vh,7px)] shadow-[0_6px_14px_rgba(10,28,12,0.34)]">
                  <h3 className="font-display text-[clamp(13px,min(1.08vw,1.8vh),16.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
                    {flipCard.frontRibbonTitle}
                  </h3>
                </div>

                <div className="flex flex-1 min-h-0 flex-col justify-between gap-[clamp(8px,1vh,14px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(16px,1.4vw,24px)] pt-[clamp(21px,2.3vh,30px)] pb-[clamp(11px,1.25vh,15px)] shadow-[0_12px_28px_rgba(8,22,10,0.36)] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div className="my-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D9D2C4]">
                    {/* Left Half: POPs Full Sentences */}
                    <div className="flex flex-col gap-[clamp(8px,0.95vh,12px)] pb-3 md:pb-0 md:pr-[clamp(14px,1.3vw,20px)]">
                      <h4 className="font-display text-[clamp(12px,0.95vw,14.5px)] font-black uppercase tracking-wider text-[#5D6556]">
                        {flipCard.popTitle}
                      </h4>
                      <ul className="flex flex-col gap-[clamp(10px,1.25vh,16px)]">
                        {flipCard.popItems.map((item) => (
                          <li
                            key={item.title}
                            className="flex items-start gap-2.5 text-[clamp(13.8px,min(1.08vw,1.88vh),16.8px)] leading-[1.38] text-[#2C3326]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full bg-[#5D6556]"
                            />
                            <span>
                              <strong className="font-extrabold text-[#1F2419]">
                                {item.title}:
                              </strong>{' '}
                              <span className="font-medium">{item.sentence}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right Half: PODs Shortened Full Sentences */}
                    <div className="flex flex-col gap-[clamp(8px,0.95vh,12px)] pt-3 md:pt-0 md:pl-[clamp(14px,1.4vw,22px)]">
                      <h4 className="font-display text-[clamp(12px,0.95vw,14.5px)] font-black uppercase tracking-wider text-[#3C7424]">
                        {flipCard.podTitle}
                      </h4>
                      <ul className="flex flex-col gap-[clamp(10px,1.25vh,16px)]">
                        {flipCard.podItems.map((item) => (
                          <li
                            key={item.title}
                            className="flex items-start gap-2.5 text-[clamp(13.8px,min(1.08vw,1.88vh),16.8px)] leading-[1.38] text-[#2C3326]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full bg-[#3C7424]"
                            />
                            <span>
                              <strong className="font-extrabold text-[#1F2419]">
                                {item.title}:
                              </strong>{' '}
                              <span className="font-medium">{item.sentence}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-end border-t border-[#D9D2C4]/75 pt-[clamp(5px,0.6vh,8px)] text-[clamp(11px,0.84vw,13px)] font-bold tracking-wide text-[#5D6556]">
                    <span>↻ {flipCard.frontCue}</span>
                  </div>
                </div>
              </article>

              {/* CARD 1 BACK: 2. MASTER BRAND POSITIONING STATEMENT (Cream & Amber Spotlight Style) */}
              <article className="col-start-1 row-start-1 flex h-full flex-col [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="relative z-10 ml-[clamp(14px,1.15vw,20px)] -mb-[clamp(12px,1.3vh,16px)] inline-flex self-start rounded-md border border-[#FCF8D0]/45 bg-[#8A5A1E] px-[clamp(13px,1.15vw,20px)] py-[clamp(4.5px,0.52vh,7px)] shadow-[0_6px_14px_rgba(10,28,12,0.34)]">
                  <h3 className="font-display text-[clamp(13px,min(1.08vw,1.8vh),16.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
                    {flipCard.backRibbonTitle}
                  </h3>
                </div>

                <div className="flex flex-1 min-h-0 flex-col justify-between gap-[clamp(10px,1.2vh,16px)] rounded-2xl border-2 border-[#D99B26] bg-[#FCF8D0] px-[clamp(18px,1.6vw,26px)] pt-[clamp(22px,2.5vh,32px)] pb-[clamp(12px,1.3vh,16px)] shadow-[0_14px_34px_rgba(6,18,8,0.44)]">
                  <div className="my-auto flex items-stretch gap-[clamp(10px,0.95vw,14px)]">
                    <span
                      aria-hidden="true"
                      className="my-1 w-[4px] shrink-0 rounded-full bg-[#8A5A1E]"
                    />
                    <RichVerbatimCopy
                      segments={flipCard.positioningSegments}
                      highlightClass="font-extrabold text-[#1F2419]"
                      bodyClass="font-medium text-[#2C3326]"
                      className="text-[clamp(15.5px,min(1.24vw,2.14vh),19.2px)] leading-[1.46]"
                    />
                  </div>

                  <div className="flex items-center justify-end border-t border-[#D99B26]/45 pt-[clamp(5px,0.6vh,8px)] text-[clamp(11px,0.84vw,13px)] font-bold tracking-wide text-[#6E4916]">
                    <span>↻ {flipCard.backCue}</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* CARD 2: BALANCED 3. MASTER BRAND MANTRA (~43% OF PART A HEIGHT) */}
          <article className="relative flex flex-[43] min-h-0 flex-col pt-[clamp(12px,1.3vh,16px)]">
            <div className="relative z-10 ml-[clamp(14px,1.15vw,20px)] -mb-[clamp(12px,1.3vh,16px)] inline-flex self-start rounded-md border border-[#FCF8D0]/30 bg-[#3C7424] px-[clamp(13px,1.15vw,20px)] py-[clamp(4.5px,0.52vh,7px)] shadow-[0_6px_14px_rgba(10,28,12,0.34)]">
              <h3 className="font-display text-[clamp(13px,min(1.08vw,1.8vh),16.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
                {mantra.ribbonTitle}
              </h3>
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D9D2C4] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] pt-[clamp(20px,2.2vh,28px)] pb-[clamp(14px,1.6vh,20px)] shadow-[0_12px_28px_rgba(8,22,10,0.36)]">
              {mantra.pillars.map((pillar) => (
                <div
                  key={pillar.word}
                  className="flex flex-col justify-center gap-[clamp(4px,0.55vh,7px)] px-[clamp(14px,1.25vw,20px)] py-[clamp(5px,0.65vh,9px)]"
                >
                  <p className="font-display text-[clamp(19px,min(1.62vw,2.7vh),25px)] font-black leading-none tracking-wide text-[#3C7424]">
                    {pillar.word}
                  </p>
                  <p className="text-[clamp(11px,0.88vw,13.4px)] font-extrabold uppercase tracking-wider text-[#8A5A1E]">
                    {pillar.role}
                  </p>
                  <p className="mt-0.5 text-[clamp(13.8px,min(1.08vw,1.86vh),16.4px)] font-medium leading-[1.38] text-[#2C3326]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </motion.section>

        {/* RIGHT COLUMN: PART B — VALUE PROPOSITION IN DEEP EMERALD & GOLD POSITIONING STYLE */}
        <motion.section
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          aria-label="Part B Product Line Nhã Vị Non Sông"
          className="flex min-h-0 flex-col gap-[clamp(10px,1.25vh,16px)]"
        >
          {/* Part B Editorial Label Bar */}
          <div className="flex shrink-0 items-center gap-3">
            <h2 className="shrink-0 font-display text-[clamp(11.5px,0.92vw,14px)] font-black uppercase tracking-[0.14em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.9)]">
              {partB.sectionLabel}
            </h2>
            <div className="h-px flex-1 bg-[#F3C45B]/40" />
          </div>

          {/* Vertically Centered Content-Hugged Card (Deep Emerald & Gold Heritage Style) */}
          <div className="flex flex-1 min-h-0 flex-col justify-center">
            <article className="relative flex flex-col pt-[clamp(12px,1.3vh,16px)]">
              <div className="relative z-10 ml-[clamp(14px,1.15vw,20px)] -mb-[clamp(12px,1.3vh,16px)] inline-flex self-start rounded-md border border-[#F3C45B]/55 bg-[#3C7424] px-[clamp(13px,1.15vw,20px)] py-[clamp(4.5px,0.52vh,7px)] shadow-[0_6px_14px_rgba(4,14,6,0.44)]">
                <h3 className="font-display text-[clamp(13px,min(1.08vw,1.8vh),16.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
                  {partB.ribbonTitle}
                </h3>
              </div>

              <div className="flex flex-col gap-[clamp(12px,1.5vh,20px)] rounded-2xl border-2 border-[#F3C45B]/60 bg-gradient-to-br from-[#18431B] to-[#0D2810] px-[clamp(18px,1.65vw,28px)] pt-[clamp(22px,2.4vh,30px)] pb-[clamp(14px,1.6vh,20px)] shadow-[0_14px_34px_rgba(4,14,6,0.52)]">
                {/* Large Trimmed Metallic Gold Nhã Vị Non Sông Crest */}
                <div className="flex flex-col items-center gap-[clamp(10px,1.2vh,14px)]">
                  <div className="flex h-[clamp(90px,12.2vh,136px)] w-[clamp(220px,20vw,290px)] items-center justify-center overflow-hidden">
                    <img
                      src={partB.lineLogoSrc}
                      alt={partB.lineLogoAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-[1.46] object-contain drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <div className="h-px w-3/4 bg-gradient-to-r from-transparent via-[#F3C45B]/60 to-transparent" />
                </div>

                {/* Enlarged Full Revised Product Value Proposition */}
                <div className="flex items-stretch gap-[clamp(10px,0.95vw,16px)]">
                  <span
                    aria-hidden="true"
                    className="my-1 w-[4px] shrink-0 rounded-full bg-[#F3C45B]"
                  />
                  <RichVerbatimCopy
                    segments={partB.segments}
                    highlightClass="font-extrabold text-[#F3C45B]"
                    bodyClass="font-medium text-[#FCF8D0]"
                    className="text-[clamp(15.4px,min(1.24vw,2.16vh),19.5px)] leading-[1.42]"
                  />
                </div>

                {/* Tight Quiet Craft Footer */}
                <div className="flex items-center justify-between border-t border-[#FCF8D0]/20 pt-[clamp(8px,1vh,12px)] text-[clamp(11.5px,0.88vw,13.8px)] font-bold tracking-wide text-[#EBF3DF]/85">
                  <span>Since 1958 Heritage Craft</span>
                  <span aria-hidden="true">·</span>
                  <span>WinMart / WM+ &amp; Branded Stores</span>
                </div>
              </div>
            </article>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
