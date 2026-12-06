import { motion } from 'motion/react';
import { SLIDE_9_DATA, type StpMatrixQuadrant } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

function MatrixQuadrantCell({ quadrant }: { quadrant: StpMatrixQuadrant }) {
  if (quadrant.isTarget) {
    return (
      <div className="relative flex h-full min-h-0 flex-col items-center justify-center gap-[clamp(5px,0.65vh,9px)] rounded-2xl bg-[#3C7424] px-[clamp(14px,1.25vw,22px)] py-[clamp(10px,1.15vh,18px)] text-center shadow-[0_12px_26px_rgba(20,46,12,0.3)]">
        {quadrant.badge && (
          <span className="text-[clamp(11.5px,min(0.9vw,1.5vh),14px)] font-extrabold uppercase tracking-[0.12em] text-[#F3C45B]">
            {quadrant.badge}
          </span>
        )}
        <h3 className="font-display text-[clamp(16.5px,min(1.42vw,2.35vh),22px)] font-black uppercase leading-tight text-[#FCF8D0]">
          {quadrant.title}
        </h3>
        <p className="text-[clamp(13px,min(1.06vw,1.8vh),16px)] font-bold leading-snug text-[#E6F2D5]">
          {quadrant.demographics}
        </p>
        <p className="text-[clamp(13.5px,min(1.1vw,1.88vh),16.5px)] font-medium italic leading-[1.35] text-white">
          {quadrant.quote}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center gap-[clamp(5px,0.65vh,9px)] rounded-2xl px-[clamp(12px,1.1vw,20px)] py-[clamp(8px,1vh,16px)] text-center">
      <h3 className="font-display text-[clamp(16px,min(1.38vw,2.28vh),21px)] font-black uppercase leading-tight text-[#1F2419]">
        {quadrant.title}
      </h3>
      <p className="text-[clamp(13px,min(1.06vw,1.8vh),16px)] font-bold leading-snug text-[#3C7424]">
        {quadrant.demographics}
      </p>
      <p className="text-[clamp(14px,min(1.14vw,1.92vh),17px)] font-medium italic leading-[1.36] text-[#2C3326]">
        {quadrant.quote}
      </p>
    </div>
  );
}

export function Slide9SegmentationTargeting() {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    bgImageSrc,
    axes,
    quadrants,
    targetSegment,
    metricsSectionLabel,
    behavioralMetrics,
    rationaleSectionLabel,
    strategicRationales,
  } = SLIDE_9_DATA;

  const topLeft = quadrants.find((q) => q.position === 'top-left')!;
  const topRight = quadrants.find((q) => q.position === 'top-right')!;
  const bottomLeft = quadrants.find((q) => q.position === 'bottom-left')!;
  const bottomRight = quadrants.find((q) => q.position === 'bottom-right')!;

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(10px,1.15vh,16px)] px-[clamp(18px,1.8vw,34px)] py-[clamp(10px,1.2vh,18px)]">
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/38 via-[#123819]/18 to-[#071A0A]/44" />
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

        <h1 className="flex-1 min-w-0 font-display text-[clamp(18px,min(1.75vw,3.15vh),29px)] font-black leading-[1.14] tracking-tight drop-shadow-[2px_2px_0_rgba(10,32,14,0.92)] text-balance">
          <span className="text-[#F3C45B]">{actionTitlePrefix}</span>{' '}
          <span className="text-[#FCF8D0]">{actionTitleBody}</span>
        </h1>
      </motion.header>

      {/* BODY: 2-COLUMN EDITORIAL SPLIT (48fr L-Axis Matrix | 52fr Profile, Metrics & Rationale) */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[48fr_52fr] gap-[clamp(16px,1.9vw,30px)] items-stretch">
        {/* COLUMN 1: EDITORIAL 2D SEGMENTATION MATRIX FRAME */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          aria-label="2D Segmentation Matrix"
          className="relative flex min-h-0 flex-col"
        >
          <div className="relative flex flex-1 min-h-0 flex-col justify-between rounded-2xl border-2 border-[#3C7424] bg-[#F7F3EE] px-[clamp(14px,1.4vw,24px)] py-[clamp(10px,1.1vh,16px)] shadow-[0_14px_32px_rgba(8,22,10,0.42)]">
            {/* Y-Axis Top Label */}
            <div className="flex shrink-0 items-center gap-2 pl-0.5 pb-[clamp(4px,0.45vh,6px)]">
              <span className="text-[clamp(13px,min(1.06vw,1.78vh),15.5px)] font-extrabold text-[#1F2419]">
                {axes.yHigh}
              </span>
              <span className="hidden xl:inline text-[clamp(12px,0.92vw,14px)] font-medium italic text-[#5D6556]">
                (Low → High)
              </span>
            </div>

            {/* L-Shaped Coordinate Frame Wrapping the 4 Quadrants */}
            <div className="relative flex flex-1 min-h-0">
              {/* Vertical Left Axis Bar with Upward Arrowhead */}
              <div
                aria-hidden="true"
                className="flex shrink-0 flex-col items-center pr-[clamp(6px,0.65vw,10px)]"
              >
                <svg
                  width="12"
                  height="11"
                  viewBox="0 0 12 11"
                  className="shrink-0 fill-[#1F2419]"
                >
                  <polygon points="6,0 12,11 0,11" />
                </svg>
                <div className="w-[2.5px] flex-1 bg-[#1F2419]" />
              </div>

              {/* Right Side: Quadrant Field + Bottom Horizontal Axis Bar */}
              <div className="flex flex-1 min-w-0 min-h-0 flex-col">
                <div className="relative grid flex-1 min-h-0 grid-cols-2 grid-rows-2 gap-[clamp(8px,0.9vw,14px)] pb-[clamp(6px,0.7vh,10px)]">
                  <MatrixQuadrantCell quadrant={topLeft} />
                  <MatrixQuadrantCell quadrant={topRight} />
                  <MatrixQuadrantCell quadrant={bottomLeft} />
                  <MatrixQuadrantCell quadrant={bottomRight} />
                </div>

                {/* Horizontal Bottom Axis Line with Right Arrowhead */}
                <div
                  aria-hidden="true"
                  className="-ml-[clamp(8px,0.8vw,12px)] flex shrink-0 items-center"
                >
                  <div className="h-[2.5px] flex-1 bg-[#1F2419]" />
                  <svg
                    width="11"
                    height="12"
                    viewBox="0 0 11 12"
                    className="shrink-0 fill-[#1F2419]"
                  >
                    <polygon points="11,6 0,0 0,12" />
                  </svg>
                </div>
              </div>
            </div>

            {/* X-Axis Bottom Endpoints (Low Origin → Refined Standards) */}
            <div className="flex shrink-0 items-baseline justify-between gap-4 pt-[clamp(4px,0.45vh,6px)] pl-[clamp(10px,1vw,16px)]">
              <span className="text-[clamp(12px,min(0.96vw,1.62vh),14.5px)] font-semibold italic text-[#5D6556]">
                {axes.xLow}
              </span>
              <span className="text-right text-[clamp(13px,min(1.06vw,1.78vh),15.5px)] font-extrabold text-[#1F2419]">
                {axes.xHigh}
              </span>
            </div>

            {/* Curved Editorial Arrow linking Target Quadrant toward Column 2 Header */}
            <svg
              aria-hidden="true"
              viewBox="0 0 88 54"
              className="pointer-events-none hidden lg:block absolute -right-[clamp(30px,2.8vw,44px)] -top-[clamp(8px,0.9vh,14px)] z-20 h-[clamp(38px,4.5vh,54px)] w-[clamp(62px,5.2vw,84px)] overflow-visible drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
            >
              <path
                d="M 4 42 Q 36 4 78 16"
                fill="none"
                stroke="#F3C45B"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <polygon points="86,18 69,7 72,24" fill="#F3C45B" />
            </svg>
          </div>
        </motion.section>

        {/* COLUMN 2: TARGET PROFILE HEADER + LIGHT BEHAVIORAL METRICS & RATIONALE PANELS */}
        <motion.section
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          aria-label="Concentrated Target Profile and Strategic Rationale"
          className="flex min-h-0 flex-col justify-between gap-[clamp(8px,1vh,14px)]"
        >
          {/* TARGET SEGMENT HEADER */}
          <div className="flex shrink-0 flex-col items-center text-center">
            <span className="text-[clamp(12.5px,min(1vw,1.68vh),15px)] font-extrabold uppercase tracking-[0.18em] text-[#F3C45B] drop-shadow-[1px_1px_0_rgba(8,22,10,0.85)]">
              {targetSegment.sectionLabel}
            </span>
            <h2 className="font-display text-[clamp(22px,min(2.15vw,3.6vh),34px)] font-black leading-[1.08] text-[#FCF8D0] drop-shadow-[2px_2px_0_rgba(10,32,14,0.88)]">
              {targetSegment.title}
            </h2>
            <p className="mt-0.5 text-[clamp(13.5px,min(1.08vw,1.82vh),16.5px)] font-bold text-[#EBF3DF] drop-shadow-[1px_1px_0_rgba(8,22,10,0.75)]">
              {targetSegment.subtitle}
            </p>
          </div>

          {/* PANEL 1: KEY BEHAVIORAL METRICS (Horizontal Full-Width Rows) */}
          <div className="flex flex-1 min-h-0 flex-col justify-between rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(14px,1.4vw,22px)] py-[clamp(10px,1.15vh,16px)] shadow-[0_12px_28px_rgba(8,22,10,0.36)]">
            <div className="flex shrink-0 items-center gap-3 pb-[clamp(4px,0.5vh,7px)]">
              <span className="h-[3px] w-9 shrink-0 rounded-full bg-[#3C7424]" />
              <h3 className="font-display text-[clamp(13.5px,min(1.1vw,1.85vh),16.5px)] font-black uppercase tracking-wide text-[#1F2419]">
                {metricsSectionLabel}
              </h3>
            </div>

            <div className="flex flex-1 min-h-0 flex-col justify-between divide-y divide-[#D9D2C4]/75">
              {behavioralMetrics.map((metric) => (
                <div
                  key={metric.value}
                  className="flex flex-1 items-center gap-[clamp(10px,1.05vw,18px)] py-[clamp(3px,0.45vh,6px)]"
                >
                  <div className="w-[clamp(74px,6vw,92px)] shrink-0">
                    <span className="font-display text-[clamp(24px,min(2.05vw,3.4vh),32px)] font-black leading-none text-[#3C7424] tabular-nums whitespace-nowrap">
                      {metric.value}
                    </span>
                  </div>
                  <p className="flex-1 min-w-0 text-[clamp(15px,min(1.18vw,2vh),18px)] font-bold leading-[1.26] text-[#1F2419]">
                    {metric.description}{' '}
                    <span className="text-[clamp(13px,min(0.98vw,1.65vh),15px)] font-semibold text-[#5D6556] whitespace-nowrap">
                      ({metric.source})
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PANEL 2: STRATEGIC RATIONALE (Clean Horizontal Bullet List) */}
          <div className="flex shrink-0 flex-col justify-between gap-[clamp(6px,0.8vh,11px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(14px,1.4vw,22px)] py-[clamp(11px,1.2vh,17px)] shadow-[0_12px_28px_rgba(8,22,10,0.36)]">
            <div className="flex shrink-0 items-center gap-3">
              <span className="h-[3px] w-9 shrink-0 rounded-full bg-[#3C7424]" />
              <h3 className="font-display text-[clamp(13.5px,min(1.1vw,1.85vh),16.5px)] font-black uppercase tracking-wide text-[#1F2419]">
                {rationaleSectionLabel}
              </h3>
            </div>

            <ul className="flex flex-col gap-[clamp(6px,0.75vh,10px)]">
              {strategicRationales.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-2.5 text-[clamp(14.5px,min(1.15vw,1.94vh),17.5px)] leading-[1.32] text-[#2C3326]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.42em] h-2 w-2 shrink-0 rounded-full bg-[#3C7424]"
                  />
                  <span>
                    <strong className="font-extrabold text-[#1F2419]">
                      {item.title}:
                    </strong>{' '}
                    <span className="font-medium">{item.summary}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
