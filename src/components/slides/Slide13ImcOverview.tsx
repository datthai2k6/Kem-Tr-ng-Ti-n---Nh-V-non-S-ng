import { motion } from 'motion/react';
import { SLIDE_13_DATA, type RichTextSegment } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

function RichSegmentList({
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

function DimensionRailCell({ label }: { label: string }) {
  return (
    <div className="flex h-full min-h-0 items-center justify-center rounded-xl border border-[#3C7424] bg-gradient-to-b from-[#1D4E1D] to-[#133716] px-2.5 py-2 text-center shadow-[0_6px_14px_rgba(6,18,8,0.28)]">
      <span className="whitespace-pre-line font-display text-[clamp(12px,min(1vw,1.7vh),15.5px)] font-black uppercase leading-[1.2] tracking-[0.08em] text-[#FCF8D0]">
        {label}
      </span>
    </div>
  );
}

export function Slide13ImcOverview() {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    botanicalBgSrc,
    dimensionColumnHeader,
    rowLabels,
    bigIdeaLabel,
    bigIdeaCopy,
    keyMessageLabel,
    keyMessageCopy,
    alwaysOnItems,
    phases,
  } = SLIDE_13_DATA;

  return (
    <div className="relative z-10 flex h-full w-full flex-col gap-[clamp(8px,0.9vh,12px)] px-[clamp(18px,1.7vw,32px)] pt-[clamp(10px,1.05vh,14px)] pb-[clamp(10px,1.05vh,14px)]">
      {/* FULL-BLEED BOTANICAL EMERALD ARTWORK BACKDROP */}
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/45 via-[#123819]/24 to-[#071A0A]/52" />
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

        <div className="shrink-0 whitespace-nowrap text-[clamp(12px,0.86vw,13.5px)] font-bold tracking-wide text-[#FCF8D0]/85">
          <span>Slide 1 of 4</span>
          <span aria-hidden="true" className="mx-1.5 text-[#F3C45B]">
            ·
          </span>
          <span className="text-[#F3C45B]">Master Overview</span>
        </div>
      </motion.header>

      {/* FULL-SCREEN 16:9 IMC MASTER MATRIX */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 0.05, ease: EASE }}
        aria-label="IMC 3-Phase Master Plan Matrix"
        className="relative z-10 grid flex-1 min-h-0 grid-cols-[minmax(126px,11.2%)_repeat(3,minmax(0,1fr))] grid-rows-[auto_auto_minmax(0,1fr)_auto_minmax(0,1.06fr)_minmax(0,1.34fr)_auto] gap-x-[clamp(8px,0.75vw,12px)] gap-y-[clamp(6px,0.65vh,9px)]"
      >
        {/* ROW 0: DIMENSION CORNER + 3 PHASE HEADERS */}
        <div className="flex items-center justify-center rounded-xl border border-[#F3C45B]/55 bg-[#113114] px-2.5 py-[clamp(6px,0.7vh,9px)] text-center shadow-[0_6px_14px_rgba(6,18,8,0.28)]">
          <span className="font-display text-[clamp(12px,min(1vw,1.7vh),15.5px)] font-black uppercase tracking-[0.12em] text-[#F3C45B]">
            {dimensionColumnHeader}
          </span>
        </div>

        {phases.map((phase) => (
          <div
            key={`${phase.id}-header`}
            className="flex items-center justify-center rounded-xl border border-[#F3C45B]/65 bg-gradient-to-r from-[#346821] via-[#28541A] to-[#1B4214] px-3 py-[clamp(6px,0.7vh,9px)] text-center shadow-[0_6px_16px_rgba(6,18,8,0.3)]"
          >
            <h2 className="whitespace-nowrap font-display text-[clamp(14px,min(1.22vw,2.05vh),19px)] font-black uppercase tracking-[0.06em] text-[#FCF8D0]">
              {phase.phaseHeader}
            </h2>
          </div>
        ))}

        {/* ROW 1: TIMELINE (CLEAN MONTH RANGE + OCCASION) */}
        <DimensionRailCell label={rowLabels.timeline} />

        {phases.map((phase) => (
          <div
            key={`${phase.id}-timeline`}
            className="flex flex-col items-center justify-center gap-[clamp(2px,0.3vh,4px)] rounded-xl border border-[#C6BBA6] bg-[#F5EFE4] px-[clamp(10px,1vw,16px)] py-[clamp(6px,0.7vh,10px)] text-center shadow-[0_6px_14px_rgba(8,22,10,0.2)]"
          >
            <span className="font-display text-[clamp(14px,min(1.16vw,1.95vh),18px)] font-black tracking-wide text-[#18441C] tabular-nums">
              {phase.monthRangeLabel}
            </span>
            <span className="text-[clamp(12px,min(0.96vw,1.6vh),15px)] font-semibold italic leading-tight text-[#3C4830]">
              {phase.seasonOccasion}
            </span>
          </div>
        ))}

        {/* ROW 2: OBJECTIVES */}
        <DimensionRailCell label={rowLabels.objectives} />

        {phases.map((phase) => (
          <div
            key={`${phase.id}-objectives`}
            className="flex min-h-0 flex-col justify-center rounded-xl border border-[#C6BBA6] bg-[#F5EFE4] px-[clamp(14px,1.15vw,20px)] py-[clamp(8px,0.85vh,12px)] shadow-[0_6px_16px_rgba(8,22,10,0.22)]"
          >
            <ul className="flex flex-col gap-[clamp(7px,0.85vh,12px)]">
              {phase.objectives.map((segments, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[clamp(13.8px,min(1.1vw,1.88vh),17.8px)] leading-[1.36] text-[#2C3326]"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-black text-[#3C7424]"
                  >
                    •
                  </span>
                  <RichSegmentList
                    segments={segments}
                    highlightClass="font-extrabold text-[#18441C]"
                    baseClass="font-medium text-[#2C3326]"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ROW 3: BIG IDEA & KEY MESSAGE (PERSONA-INSPIRED EMERALD, GOLD SCRIPT & CREAM BLACK LOCKUP) */}
        <DimensionRailCell label={rowLabels.bigIdeaKeyMessage} />

        <div className="col-span-3 flex items-center justify-center gap-[clamp(20px,2.8vw,48px)] rounded-xl border-2 border-[#F3C45B] bg-gradient-to-r from-[#0C290F] via-[#18481D] to-[#0C290F] px-[clamp(18px,2vw,32px)] py-[clamp(8px,0.95vh,13px)] shadow-[0_10px_24px_rgba(4,14,6,0.45)]">
          <div className="flex flex-col items-center text-center">
            <span className="font-display text-[clamp(10px,0.78vw,12px)] font-extrabold uppercase tracking-[0.2em] text-[#FCF8D0]/85 drop-shadow-[1px_1px_0_rgba(8,22,10,0.9)]">
              {bigIdeaLabel}
            </span>
            <span className="font-script text-[clamp(30px,min(2.65vw,4.35vh),44px)] font-bold leading-[1.02] text-[#F3C45B] drop-shadow-[2px_3px_0_rgba(10,32,14,0.94)]">
              {bigIdeaCopy}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="h-[clamp(30px,3.8vh,44px)] w-px shrink-0 bg-[#F3C45B]/55"
          />

          <div className="flex flex-col items-center text-center">
            <span className="font-display text-[clamp(10px,0.78vw,12px)] font-extrabold uppercase tracking-[0.2em] text-[#FCF8D0]/85 drop-shadow-[1px_1px_0_rgba(8,22,10,0.9)]">
              {keyMessageLabel}
            </span>
            <span className="mt-0.5 font-display text-[clamp(16.5px,min(1.48vw,2.45vh),24px)] font-black uppercase tracking-[0.06em] leading-[1.12] text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(10,32,14,0.94)]">
              {keyMessageCopy}
            </span>
          </div>
        </div>

        {/* ROW 4: KEY HOOK / KEY ACTIVITY (WARM AMBER-GOLD SPOTLIGHT CARDS) */}
        <DimensionRailCell label={rowLabels.keyHook} />

        {phases.map((phase) => (
          <div
            key={`${phase.id}-hooks`}
            className="flex min-h-0 flex-col justify-center rounded-xl border-2 border-[#D99B26] bg-gradient-to-br from-[#FCF8D0] to-[#F5E7AE] px-[clamp(14px,1.15vw,20px)] py-[clamp(8px,0.85vh,12px)] shadow-[0_8px_20px_rgba(6,18,8,0.28)]"
          >
            <ul className="flex flex-col gap-[clamp(7px,0.85vh,12px)]">
              {phase.keyHooks.map((segments, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[clamp(13.8px,min(1.1vw,1.86vh),17.5px)] leading-[1.35] text-[#1F2419]"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-black text-[#8A5A1E]"
                  >
                    •
                  </span>
                  <RichSegmentList
                    segments={segments}
                    highlightClass="font-black text-[#8A5A1E]"
                    baseClass="font-semibold text-[#1F2419]"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ROW 5: SUPPORTING ACTIVITIES */}
        <DimensionRailCell label={rowLabels.supporting} />

        {phases.map((phase) => (
          <div
            key={`${phase.id}-supporting`}
            className="flex min-h-0 flex-col justify-center rounded-xl border border-[#C6BBA6] bg-[#F7F3EE] px-[clamp(14px,1.15vw,20px)] py-[clamp(7px,0.75vh,11px)] shadow-[0_6px_16px_rgba(8,22,10,0.22)]"
          >
            <ul className="flex flex-col gap-[clamp(5px,0.62vh,9px)]">
              {phase.supportingActivities.map((segments, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[clamp(13px,min(1.02vw,1.72vh),16.4px)] leading-[1.32] text-[#2C3326]"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-black text-[#3C7424]"
                  >
                    •
                  </span>
                  <RichSegmentList
                    segments={segments}
                    highlightClass="font-extrabold text-[#18441C]"
                    baseClass="font-medium text-[#2C3326]"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ROW 6: ALWAYS-ON (FULL-WIDTH YEAR-ROUND FOUNDATION BAR) */}
        <DimensionRailCell label={rowLabels.alwaysOn} />

        <div className="col-span-3 flex items-center justify-between gap-[clamp(12px,1.3vw,22px)] rounded-xl border border-[#C6BBA6] bg-[#EFE7D6] px-[clamp(14px,1.3vw,22px)] py-[clamp(8px,0.9vh,13px)] shadow-[0_6px_16px_rgba(8,22,10,0.22)]">
          {alwaysOnItems.map((item) => (
            <div
              key={item.number}
              className="flex min-w-0 items-baseline gap-1.5 text-[clamp(12.6px,min(0.98vw,1.65vh),15.5px)] leading-[1.3] text-[#1F2419]"
            >
              <span className="shrink-0 font-display font-black text-[#3C7424] tabular-nums">
                ({item.number})
              </span>
              <span>
                <strong className="font-extrabold text-[#1F2419]">
                  {item.title}
                </strong>
                {item.detail ? (
                  <span className="font-medium text-[#4A5342]">
                    {' '}
                    {item.detail}
                  </span>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
