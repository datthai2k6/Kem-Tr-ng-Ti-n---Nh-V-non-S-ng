import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import { SLIDE_3_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ZoomedMediaState {
  src: string;
  alt: string;
  caption: string;
}

function MarketShareColumnChart() {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);
  const data = SLIDE_3_DATA.marketShare;

  // Column chart bounded tightly from 3% to 5%
  const yMin = 3;
  const yMax = 5;
  const svgWidth = 520;
  const svgHeight = 305;
  const pad = { top: 28, right: 16, bottom: 34, left: 48 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const yToPx = (val: number) =>
    pad.top + ((yMax - val) / (yMax - yMin)) * plotH;
  const basePx = yToPx(yMin);

  const slotW = plotW / data.length;
  const barW = Math.min(60, slotW * 0.58);
  const yTicks = [3, 3.5, 4, 4.5, 5];

  const hoveredItem = data.find((d) => d.year === hoveredYear) ?? null;

  return (
    <div className="relative flex-1 min-h-[210px] w-full flex flex-col justify-center">
      {hoveredItem && (
        <div className="pointer-events-none absolute right-2 top-0 z-10 rounded-md border border-[#DC2626]/50 bg-[#FCF8D0] px-2.5 py-1 text-[12.5px] font-bold text-[#1F2419] shadow-xs">
          {hoveredItem.year}:{' '}
          <span
            className={`font-black ${
              hoveredItem.isStart ? 'text-[#3C7424]' : 'text-[#DC2626]'
            }`}
          >
            {hoveredItem.label}
          </span>{' '}
          market share
        </div>
      )}

      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="Kem Tràng Tiền Market Share Column Chart from 2020 to 2025"
      >
        {/* Horizontal Gridlines & Y-Axis Ticks (3% to 5%) */}
        {yTicks.map((tick) => {
          const y = yToPx(tick);
          const isBaseline = tick === yMin;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                y1={y}
                x2={svgWidth - pad.right}
                y2={y}
                stroke={isBaseline ? '#B0A494' : '#E2DBD0'}
                strokeWidth={isBaseline ? 1.8 : 1}
                strokeDasharray={isBaseline ? undefined : '4 3'}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fill="#5D6556"
                fontSize="12"
                fontWeight="700"
                fontFamily="Montserrat, sans-serif"
              >
                {Number.isInteger(tick) ? `${tick}%` : `${tick.toFixed(1)}%`}
              </text>
            </g>
          );
        })}

        {/* Grounded Column Bars (2020 in green; 2021–2025 in red) */}
        {data.map((item, idx) => {
          const cx = pad.left + slotW * idx + slotW / 2;
          const x = cx - barW / 2;
          const valY = yToPx(item.value);
          const barH = Math.max(4, basePx - valY);
          const isHovered = hoveredYear === item.year;

          return (
            <g
              key={item.year}
              onMouseEnter={() => setHoveredYear(item.year)}
              onMouseLeave={() => setHoveredYear(null)}
              className="cursor-pointer"
            >
              <motion.rect
                initial={{ y: basePx, height: 0 }}
                animate={{ y: valY, height: barH }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                x={x}
                width={barW}
                rx={6}
                fill={
                  item.isStart
                    ? isHovered
                      ? '#3C7424'
                      : '#5E9C4F'
                    : isHovered
                      ? '#B91C1C'
                      : '#DC2626'
                }
              />

              {/* Direct Percentage Label Above Column */}
              <text
                x={cx}
                y={valY - 8}
                textAnchor="middle"
                fill={item.isStart ? '#3C7424' : '#DC2626'}
                fontSize={item.isEnd || item.isStart ? '16' : '15'}
                fontWeight="900"
                fontFamily="Montserrat, sans-serif"
              >
                {item.label}
              </text>

              {/* Year Label Below Baseline */}
              <text
                x={cx}
                y={basePx + 22}
                textAnchor="middle"
                fill={item.isEnd ? '#DC2626' : '#1F2419'}
                fontSize="14.5"
                fontWeight="800"
                fontFamily="Montserrat, sans-serif"
              >
                {item.year}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Slide3BrandIssues() {
  const [zoomedMedia, setZoomedMedia] = useState<ZoomedMediaState | null>(null);

  useEffect(() => {
    if (!zoomedMedia) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setZoomedMedia(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedMedia]);

  const {
    actionTitle,
    marketShareSource,
    retailDisruption,
    brandDilution,
    keyTakeaway,
  } = SLIDE_3_DATA;

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,1.1vh,16px)] px-[clamp(16px,1.5vw,28px)] py-[clamp(10px,1.2vh,20px)]">
      {/* HEADER ZONE: Original White Logo + Stacked 02 Label + Full-Width Action Title */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="flex shrink-0 items-center gap-5"
      >
        <div className="flex shrink-0 items-center gap-3">
          <img
            src="/assets/aistudio/logo-white_d688393c.png"
            alt="Kem Tràng Tiền Since 1958"
            referrerPolicy="no-referrer"
            className="h-[clamp(46px,5.2vh,64px)] w-auto object-contain drop-shadow-xs"
          />
          <div className="hidden sm:block h-[clamp(34px,4vh,48px)] w-px bg-[#FCF8D0]/35" />
          <div className="hidden sm:flex flex-col text-[clamp(11.5px,0.8vw,14px)] font-extrabold leading-[1.15] tracking-wide text-white">
            <span className="text-[#FCF8D0] tabular-nums">02</span>
            <span>Brand</span>
            <span>Issues</span>
          </div>
        </div>

        <h1 className="flex-1 min-w-0 font-display text-[clamp(24px,2.25vw,40px)] font-black leading-[1.12] tracking-tight text-[#FCF8D0] kt-headline-shadow">
          {actionTitle}
        </h1>
      </motion.header>

      {/* BODY: ASYMMETRIC 2-COLUMN SPLIT (44fr | 56fr) */}
      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[44fr_56fr] gap-[clamp(12px,1.2vw,22px)]">
        {/* LEFT COLUMN: 1. DECLINING MARKET SHARE (COLUMN CHART) + COMPACT 3. BRAND DILUTION */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          aria-label="Market Share Decline and Brand Dilution"
          className="flex flex-col justify-between gap-[clamp(8px,1vh,14px)] rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(14px,1.3vw,22px)] kt-card-shadow min-h-0"
        >
          {/* TOP BLOCK: 1. Declining Market Share */}
          <div className="flex flex-1 min-h-0 flex-col justify-between">
            <div className="flex items-baseline justify-between gap-2 shrink-0 pb-1">
              <h2 className="font-display text-[clamp(17px,1.25vw,23px)] font-black text-[#1F2419]">
                1. Declining Market Share
              </h2>
              <span className="text-[clamp(12px,0.82vw,14.5px)] font-bold text-[#5D6556] whitespace-nowrap">
                {marketShareSource}
              </span>
            </div>

            <MarketShareColumnChart />
          </div>

          {/* BOTTOM BLOCK: Compact 3. Brand Dilution via Horizontal Extensions */}
          <div className="flex shrink-0 flex-col gap-2 rounded-xl bg-[#FCF8D0]/80 border border-[#D9D2C4] px-[clamp(12px,1.1vw,18px)] py-[clamp(10px,1vh,14px)]">
            <h2 className="font-display text-[clamp(15.5px,1.12vw,20px)] font-black text-[#1F2419] leading-tight">
              {brandDilution.title}
            </h2>

            <p className="text-[clamp(13.5px,1.02vw,17.5px)] font-semibold text-[#1F2419] leading-[1.34]">
              {brandDilution.copy}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9D2C4]/80 pt-1.5 text-[clamp(12px,0.86vw,14.5px)] font-bold">
              <span className="text-[#3C4830]">
                Core Ice Cream Equity · Diluted
              </span>
              <span className="text-[#DC2626]">
                Chè &amp; Coffee · Discontinued
              </span>
            </div>
          </div>
        </motion.section>

        {/* RIGHT COLUMN: 2. RETAIL DISRUPTION & CHANNEL CONSTRAINTS */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          aria-label="Retail Disruption and Channel Constraints"
          className="flex flex-col justify-between gap-[clamp(10px,1.1vh,16px)] rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(14px,1.3vw,22px)] kt-card-shadow min-h-0"
        >
          <div className="flex items-baseline justify-between gap-2 shrink-0">
            <h2 className="font-display text-[clamp(17px,1.25vw,23px)] font-black text-[#1F2419]">
              2. Retail Disruption &amp; Channel Constraints
            </h2>
            <span className="text-[clamp(12px,0.82vw,14.5px)] font-bold text-[#5D6556] whitespace-nowrap">
              {retailDisruption.source}
            </span>
          </div>

          {/* TWO-COLUMN STAGE: Left (Flagship + Narrow Limited Channel Reach) | Right (New Location Note + Full-Height Reviews) */}
          <div className="grid flex-1 min-h-0 grid-cols-1 sm:grid-cols-[41fr_59fr] gap-[clamp(10px,1vw,16px)] items-stretch">
            {/* LEFT SUB-COLUMN: Flagship Closure Photo (Top) + Narrowed Limited Channel Reach (Bottom) */}
            <div className="flex min-h-0 flex-col justify-between gap-[clamp(8px,0.9vh,12px)]">
              {/* Flagship Closure Photo + Caption */}
              <div className="flex flex-[45] min-h-0 flex-col">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedMedia({
                      src: retailDisruption.flagshipImageSrc,
                      alt: retailDisruption.flagshipImageAlt,
                      caption:
                        'Official Announcement: Tạm biệt điểm bán Flagship Store 35 Tràng Tiền từ 15/09',
                    })
                  }
                  aria-label="Inspect 35 Tràng Tiền flagship farewell announcement"
                  className="group relative flex-1 min-h-0 w-full overflow-hidden rounded-xl border border-[#D9D2C4] bg-[#1F2419] focus-visible:outline-2 focus-visible:outline-[#3C7424]"
                >
                  <img
                    src={retailDisruption.flagshipImageSrc}
                    alt={retailDisruption.flagshipImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-md bg-[#1F2419]/85 px-1.5 py-0.5 text-[10.5px] font-bold text-[#FCF8D0]">
                    <Maximize2 className="h-2.5 w-2.5" />
                    <span>Inspect</span>
                  </span>
                </button>
                <p className="mt-1 shrink-0 text-center text-[clamp(11px,0.78vw,13.5px)] font-extrabold text-[#DC2626] leading-tight">
                  {retailDisruption.flagshipCaption}
                </p>
              </div>

              {/* Narrowed Limited Channel Reach Block (Proportional Text + Larger 2x2 Greyscale Stickers) */}
              <div className="flex flex-[55] min-h-0 flex-col justify-between gap-1.5 rounded-xl bg-[#E4D8C0]/75 border border-[#D9D2C4] p-[clamp(10px,0.95vw,15px)]">
                <div className="flex flex-wrap items-baseline justify-between gap-1 shrink-0">
                  <h3 className="font-display text-[clamp(14px,1.02vw,18px)] font-black text-[#1F2419] leading-tight">
                    {retailDisruption.channelTitle}
                  </h3>
                  <span className="text-[clamp(11px,0.76vw,13px)] font-extrabold text-[#DC2626] whitespace-nowrap">
                    Absent in MT / CVS
                  </span>
                </div>

                <p className="text-[clamp(12px,0.86vw,14.5px)] font-semibold text-[#1F2419] leading-[1.28]">
                  {retailDisruption.channelCopy}
                </p>

                {/* 4 Modern Trade & CVS Chain Logos as Larger 2x2 Borderless Greyscale Stickers */}
                <div className="grid flex-1 min-h-0 grid-cols-2 items-center justify-items-center gap-x-[clamp(10px,1vw,16px)] gap-y-[clamp(6px,0.8vh,10px)] pt-1">
                  {retailDisruption.missingChains.map((chain) => (
                    <img
                      key={chain.name}
                      src={chain.src}
                      alt={chain.alt}
                      title={`${chain.name} (Absent)`}
                      referrerPolicy="no-referrer"
                      className={`h-[clamp(42px,5.6vh,64px)] w-full max-w-[138px] object-contain grayscale contrast-125 opacity-85 ${
                        chain.name === 'GO!' ? 'rounded-xs' : 'mix-blend-multiply'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SUB-COLUMN: New Location Note + 2 Google Map Review Screenshots */}
            <div className="flex min-h-0 flex-col gap-[clamp(6px,0.8vh,10px)]">
              <div className="shrink-0 rounded-lg border border-[#3C7424]/30 bg-[#FCF8D0]/85 px-3 py-1.5 text-center">
                <p className="text-[clamp(12px,0.88vw,15px)] font-extrabold text-[#1F2419] leading-snug">
                  {retailDisruption.googleReviewsNote}
                </p>
              </div>

              <div className="grid flex-1 min-h-0 grid-rows-2 gap-[clamp(8px,0.9vh,12px)]">
                {retailDisruption.googleReviews.map((review) => (
                  <div key={review.id} className="flex flex-col min-h-0">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedMedia({
                          src: review.src,
                          alt: review.alt,
                          caption: `Google Maps Review · ${review.caption}`,
                        })
                      }
                      aria-label={`Inspect ${review.alt}`}
                      className="group relative flex flex-1 min-h-0 w-full items-center justify-center overflow-hidden rounded-xl border border-[#D9D2C4] bg-white p-2 shadow-xs transition-colors hover:border-[#DC2626]/70 focus-visible:outline-2 focus-visible:outline-[#3C7424]"
                    >
                      <img
                        src={review.src}
                        alt={review.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </button>
                    <p className="mt-1 shrink-0 text-center text-[clamp(11.5px,0.84vw,14.5px)] font-extrabold text-[#1F2419] leading-tight">
                      {review.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* KEY TAKEAWAY SYNTHESIS BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
        className="flex shrink-0 items-center gap-[clamp(14px,1.4vw,24px)] rounded-xl bg-[#FCF8D0] border-2 border-[#3C7424] px-[clamp(18px,1.8vw,32px)] py-[clamp(12px,1.6vh,24px)] kt-card-shadow"
      >
        <img
          src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
          alt="35 Tràng Tiền postmark stamp"
          referrerPolicy="no-referrer"
          className="h-[clamp(52px,6vh,74px)] w-[clamp(52px,6vh,74px)] shrink-0 object-contain opacity-90 -rotate-6"
        />
        <p className="text-[clamp(16.5px,1.38vw,24px)] font-bold text-[#1F2419] leading-[1.32]">
          <span className="mr-2.5 font-black uppercase tracking-wide text-[#3C7424]">
            Key Takeaway:
          </span>
          {keyTakeaway}
        </p>
      </motion.div>

      {/* Lightbox Modal for Flagship Photo or Google Maps Review Screenshots */}
      <AnimatePresence>
        {zoomedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedMedia(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomedMedia.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2419]/80 p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full overflow-hidden rounded-2xl border-2 border-[#FCF8D0] bg-[#F7F3EE] p-4 kt-card-shadow"
            >
              <button
                type="button"
                onClick={() => setZoomedMedia(null)}
                aria-label="Close media preview"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F2419]/85 text-[#FCF8D0] hover:bg-[#3C7424]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                <img
                  src={zoomedMedia.src}
                  alt={zoomedMedia.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[71vh] w-full rounded-lg object-contain"
                />
              </div>
              <p className="mt-2.5 px-2 text-center text-sm font-bold text-[#1F2419]">
                {zoomedMedia.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
