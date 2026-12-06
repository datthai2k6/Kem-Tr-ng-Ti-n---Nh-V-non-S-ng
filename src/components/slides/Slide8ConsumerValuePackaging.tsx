import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Store } from 'lucide-react';
import { SLIDE_8_DATA, type Slide8PackagingCard } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface Slide8ConsumerValuePackagingProps {
  activeCardIndex: number;
  isPortfolioFlipped: boolean;
  onNextCard: () => void;
  onTogglePortfolioFlip: () => void;
}

function getPackagingImageClass(id: Slide8PackagingCard['id']): string {
  switch (id) {
    case 'cups':
    case 'sticks':
      return 'h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]';
    case 'family-box':
      return 'h-full w-full object-cover object-[56%_62%] scale-[1.09] origin-[75%_38%] transition-transform duration-300 group-hover:scale-[1.13]';
  }
}

function getPackagingBackdropClass(id: Slide8PackagingCard['id']): string {
  switch (id) {
    case 'cups':
      return 'bg-[#DEDFDD]';
    case 'sticks':
      return 'bg-[#D3D4D1]';
    case 'family-box':
      return 'bg-[#E2D5C2]';
  }
}

export function Slide8ConsumerValuePackaging({
  activeCardIndex,
  isPortfolioFlipped,
  onNextCard,
  onTogglePortfolioFlip,
}: Slide8ConsumerValuePackagingProps) {
  const {
    actionTitle,
    headerLogoSrc,
    headerLogoAlt,
    bgPatternSrc,
    portfolioSectionTitle,
    priceRangeTag,
    winMartLogoSrc,
    winMartPlusLogoSrc,
    unifiedRows,
    packagingSectionTitle,
    packagingCards,
    smartObjectives,
    keyTakeaway,
  } = SLIDE_8_DATA;

  const totalCards = packagingCards.length;
  const safeIndex = ((activeCardIndex % totalCards) + totalCards) % totalCards;
  const activeCard = packagingCards[safeIndex];
  const nextCard1 = packagingCards[(safeIndex + 1) % totalCards];
  const nextCard2 = packagingCards[(safeIndex + 2) % totalCards];

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,0.95vh,14px)] px-[clamp(18px,1.7vw,32px)] py-[clamp(10px,1.1vh,16px)]">
      {/* FULL-BLEED HERITAGE PATTERN BACKGROUND (Consistent with Slide 04.1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-repeat bg-[length:380px_auto]"
          style={{ backgroundImage: `url(${bgPatternSrc})` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#10381C]/45 via-[#144322]/20 to-[#0B2613]/45" />
      </div>

      {/* HEADER ZONE: White Nhã Vị Non Sông Emblem + Stacked 04 Label + Title */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center gap-4"
      >
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex h-[clamp(48px,5.4vh,66px)] w-[clamp(96px,8.2vw,134px)] shrink-0 items-center justify-center overflow-hidden">
            <img
              src={headerLogoSrc}
              alt={headerLogoAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.42] object-contain mix-blend-screen brightness-110 contrast-125"
            />
          </div>
          <div className="hidden sm:block h-[clamp(32px,3.8vh,44px)] w-px bg-[#FCF8D0]/40" />
          <div className="hidden sm:flex flex-col text-[clamp(12px,0.85vw,14.5px)] font-extrabold leading-[1.15] tracking-wide text-white">
            <span className="text-[#FCF8D0] tabular-nums">04</span>
            <span>Product</span>
            <span>Concept</span>
          </div>
        </div>

        <h1 className="flex-1 min-w-0 font-display text-[clamp(21px,2.1vw,36px)] font-black leading-[1.1] tracking-tight text-[#FCF8D0] drop-shadow-[3px_3px_0_rgba(14,42,20,0.88)]">
          {actionTitle}
        </h1>
      </motion.header>

      {/* BODY: 2-COLUMN SPLIT (64fr Flippable Portfolio / SMART Objectives | 36fr Packaging Card Stack) */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[64fr_36fr] gap-[clamp(14px,1.5vw,24px)] items-stretch">
        {/* COLUMN 1: 3D FLIPPING CONTAINER (FRONT: Format Portfolio · BACK: Campaign SMART Objectives) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.06, ease: EASE }}
          className="relative min-h-0 [perspective:1400px]"
        >
          <div
            className={`relative grid h-full min-h-0 grid-cols-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
              isPortfolioFlipped ? '[transform:rotateY(180deg)]' : ''
            }`}
          >
            {/* FRONT FACE: 1. MULTI-FORMAT PORTFOLIO, PRICING & DISTRIBUTION */}
            <section
              aria-label="Multi-Format Portfolio, Pricing and Distribution"
              className="col-start-1 row-start-1 flex h-full min-h-0 flex-col justify-between gap-[clamp(8px,0.95vh,13px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(18px,1.65vw,26px)] py-[clamp(12px,1.4vh,20px)] kt-card-shadow [backface-visibility:hidden]"
            >
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-[clamp(18px,1.48vw,25px)] font-black text-[#1F2419]">
                  {portfolioSectionTitle}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="font-display text-[clamp(14px,1.12vw,19.5px)] font-black text-[#3C7424] tabular-nums whitespace-nowrap">
                    {priceRangeTag}
                  </span>
                  <button
                    type="button"
                    onClick={onTogglePortfolioFlip}
                    aria-label="Flip to Campaign SMART Objectives"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#3C7424]/45 bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#3C7424] transition-colors hover:bg-[#FCF8D0] hover:border-[#3C7424]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>SMART Objectives</span>
                  </button>
                </div>
              </div>

              {/* Spacious Unified 3-Column Table */}
              <div className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-xl border border-[#D9D2C4] bg-white">
                {/* Column Headers */}
                <div className="grid shrink-0 grid-cols-[48fr_20fr_32fr] items-center gap-3 border-b border-[#D9D2C4] bg-[#F2F7EE] px-[clamp(12px,1.2vw,20px)] py-[clamp(7px,0.85vh,12px)] text-[clamp(11.5px,0.9vw,14.5px)] font-black uppercase tracking-wide text-[#3C4830]">
                  <div>Product Format</div>
                  <div className="text-right">Price (VND)</div>
                  <div className="pl-2">Distribution Channel</div>
                </div>

                {/* 7 Generous Single-Line Rows */}
                <div className="flex flex-1 min-h-0 flex-col divide-y divide-[#D9D2C4]/75">
                  {unifiedRows.map((row) => (
                    <div
                      key={row.format}
                      className={`grid flex-1 min-h-0 grid-cols-[48fr_20fr_32fr] items-center gap-3 px-[clamp(12px,1.2vw,20px)] py-[clamp(4px,0.5vh,8px)] ${
                        row.channelType === 'modern-retail' ? 'bg-[#FCF8D0]/28' : ''
                      }`}
                    >
                      {/* Product Format */}
                      <div className="min-w-0 leading-snug">
                        <span className="text-[clamp(13px,min(1.06vw,1.82vh),17.5px)] font-extrabold text-[#1F2419]">
                          {row.format}
                        </span>
                        {row.viLabel ? (
                          <>
                            {' '}
                            <span className="text-[clamp(11.5px,min(0.92vw,1.58vh),15px)] font-semibold text-[#5D6556]">
                              ({row.viLabel})
                            </span>
                          </>
                        ) : null}
                      </div>

                      {/* Price (VND) */}
                      <div className="text-right font-display text-[clamp(13px,min(1.08vw,1.85vh),17.5px)] font-black text-[#3C7424] tabular-nums whitespace-nowrap">
                        {row.price}
                      </div>

                      {/* Distribution Channel */}
                      <div className="flex items-center gap-1.5 pl-2 min-w-0">
                        {row.channelType === 'on-premise' ? (
                          <div className="flex items-center gap-1.5 text-[clamp(12px,min(0.95vw,1.62vh),16px)] font-bold text-[#3C4830]">
                            <Store className="h-4 w-4 shrink-0 text-[#3C7424]" />
                            <span className="truncate">{row.channelLabel}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 min-w-0">
                            <img
                              src={winMartLogoSrc}
                              alt="WinMart"
                              referrerPolicy="no-referrer"
                              className="h-[clamp(17px,2vh,23px)] w-auto shrink-0 rounded-[4px] object-contain shadow-2xs"
                            />
                            <img
                              src={winMartPlusLogoSrc}
                              alt="WinMart+"
                              referrerPolicy="no-referrer"
                              className="h-[clamp(17px,2vh,23px)] w-auto shrink-0 rounded-[4px] object-contain shadow-2xs"
                            />
                            <span className="truncate text-[clamp(11px,min(0.84vw,1.42vh),14px)] font-bold text-[#3C4830]">
                              {row.channelLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* BACK FACE: CAMPAIGN-WIDE SMART OBJECTIVES (Oversized KPI Number Blocks) */}
            <section
              aria-label="Campaign SMART Objectives"
              className="col-start-1 row-start-1 flex h-full min-h-0 flex-col justify-between gap-[clamp(8px,1vh,12px)] rounded-2xl border-2 border-[#C59B27]/85 bg-[#FAF8F2] px-[clamp(16px,1.5vw,24px)] py-[clamp(10px,1.25vh,18px)] kt-card-shadow [backface-visibility:hidden] [transform:rotateY(180deg)]"
            >
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#D9D2C4] pb-2">
                <div>
                  <span className="block font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#B83A2D]">
                    {smartObjectives.badgeTag}
                  </span>
                  <h2 className="font-display text-[clamp(17px,1.42vw,24px)] font-black leading-tight text-[#1B4332]">
                    {smartObjectives.sectionTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onTogglePortfolioFlip}
                  aria-label="Flip back to Format Portfolio table"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#3C7424] bg-[#1B4332] px-3 py-1.5 text-[12px] font-extrabold text-[#FCF8D0] transition-colors hover:bg-[#2F5D1C]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Format Portfolio</span>
                </button>
              </div>

              <div className="flex flex-1 min-h-0 flex-col justify-between gap-[clamp(8px,1.1vh,14px)]">
                {/* ZONE 1: MARKETING OBJECTIVE (6 KPI Blocks · 3x2 Grid) */}
                <article className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-xl border border-[#3C7424]/45 bg-white shadow-xs">
                  <div className="flex shrink-0 items-center justify-between border-b border-[#3C7424]/25 bg-[#1B4332] px-4 py-1.5">
                    <h3 className="font-display text-[clamp(12.5px,1vw,15.5px)] font-black uppercase tracking-wider text-[#FCF8D0]">
                      {smartObjectives.marketingTitle}
                    </h3>
                    <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#F3C45B]">
                      Share · Acquisition · Volume · Retention
                    </span>
                  </div>

                  <div className="grid flex-1 min-h-0 grid-cols-2 md:grid-cols-3 gap-2.5 p-2.5">
                    {smartObjectives.marketingKpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="flex flex-col justify-center rounded-lg border border-[#D9D2C4]/80 bg-[#F7F9F5] px-3 py-2"
                      >
                        <p className="font-display text-[clamp(21px,min(1.85vw,3.1vh),32px)] font-black leading-none tracking-tight tabular-nums text-[#1B4332]">
                          {kpi.metric}
                        </p>
                        <p className="mt-1 font-display text-[clamp(12px,0.95vw,14px)] font-extrabold leading-tight text-[#3C7424]">
                          {kpi.label}
                        </p>
                        <p className="mt-0.5 text-[clamp(11px,0.82vw,12.5px)] font-medium leading-snug text-[#464D3E]">
                          {kpi.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>

                {/* ZONE 2: COMMUNICATION OBJECTIVE (4 KPI Blocks · 4-Column Row) */}
                <article className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-xl border border-[#C59B27]/65 bg-white shadow-xs">
                  <div className="flex shrink-0 items-center justify-between border-b border-[#C59B27]/35 bg-[#8A5A1E] px-4 py-1.5">
                    <h3 className="font-display text-[clamp(12.5px,1vw,15.5px)] font-black uppercase tracking-wider text-[#FCF8D0]">
                      {smartObjectives.communicationTitle}
                    </h3>
                    <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#FCF8D0]/85">
                      Awareness · Reach · Modern Heritage Association
                    </span>
                  </div>

                  <div className="grid flex-1 min-h-0 grid-cols-2 md:grid-cols-4 gap-2.5 p-2.5">
                    {smartObjectives.communicationKpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="flex flex-col justify-center rounded-lg border border-[#C59B27]/40 bg-[#FCF9F0] px-3 py-2"
                      >
                        <p className="font-display text-[clamp(22px,min(1.95vw,3.3vh),34px)] font-black leading-none tracking-tight tabular-nums text-[#8A5A1E]">
                          {kpi.metric}
                        </p>
                        <p className="mt-1 font-display text-[clamp(12px,0.95vw,14px)] font-extrabold leading-tight text-[#1F2419]">
                          {kpi.label}
                        </p>
                        <p className="mt-0.5 text-[clamp(11px,0.82vw,12.5px)] font-medium leading-snug text-[#5D6556]">
                          {kpi.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </section>
          </div>
        </motion.div>

        {/* COLUMN 2: 2. PACKAGING (CLASSIC ROUNDED-RECTANGLE SEQUENTIAL CARD STACK) */}
        <motion.section
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          aria-label="Nhã Vị Non Sông Packaging Showcase"
          className="relative flex min-h-0 flex-col items-center justify-center py-[clamp(2px,0.4vh,6px)] pl-[clamp(4px,0.5vw,10px)] pr-[clamp(14px,1.4vw,24px)]"
        >
          <div className="relative h-full w-full min-h-[280px]">
            {/* Background Stack Layer 2 (Backmost Edge Peek) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[15px] translate-y-[9px] rotate-[3deg] rounded-3xl border-[5px] border-[#FCF8D0]/80 shadow-[0_14px_30px_rgba(10,24,12,0.34)]"
              style={{ backgroundColor: nextCard2.bannerBg }}
            />

            {/* Background Stack Layer 1 (Mid Edge Peek) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[7px] translate-y-[4px] rotate-[1.5deg] rounded-3xl border-[5px] border-[#FCF8D0]/95 shadow-[0_16px_36px_rgba(10,24,12,0.38)]"
              style={{ backgroundColor: nextCard1.bannerBg }}
            />

            {/* Permanent Outer Button: Click through Cup -> Stick -> 450g Box -> Flip Format Portfolio to SMART Objectives */}
            <button
              type="button"
              onClick={onNextCard}
              aria-label={
                isPortfolioFlipped
                  ? 'All packaging cards viewed — click to reset cycle'
                  : safeIndex === totalCards - 1
                    ? `${packagingSectionTitle}: ${activeCard.formatName} — click to flip Format Portfolio and reveal SMART Objectives`
                    : `${packagingSectionTitle}: ${activeCard.formatName} — click to view next packaging format`
              }
              className="group relative z-20 flex h-full w-full cursor-pointer touch-manipulation flex-col rounded-3xl bg-[#FCF8D0] p-[clamp(6px,0.55vw,9px)] text-left shadow-[0_22px_48px_rgba(8,22,10,0.52)] transition-transform duration-150 hover:scale-[1.012] active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
            >
              <div className="pointer-events-none relative h-full w-full overflow-hidden rounded-[18px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCard.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    className="pointer-events-none flex h-full w-full flex-col bg-[#E5E6E4]"
                  >
                    {/* Classic Clean Packaging Header Banner */}
                    <div
                      style={{ backgroundColor: activeCard.bannerBg }}
                      className="flex shrink-0 items-center justify-between gap-3 px-[clamp(14px,1.35vw,20px)] py-[clamp(7px,0.85vh,11px)]"
                    >
                      <div className="min-w-0">
                        <span className="block text-[clamp(10px,0.75vw,12px)] font-extrabold uppercase tracking-wider text-[#FCF8D0]/85">
                          {packagingSectionTitle}
                        </span>
                        <span className="block truncate font-condensed text-[clamp(19px,min(1.8vw,2.9vh),28px)] leading-none tracking-wide text-[#FCF8D0] drop-shadow-[2px_2px_0_rgba(31,36,25,0.45)]">
                          {activeCard.bannerTitle}
                        </span>
                      </div>
                      <span className="shrink-0 font-display text-[clamp(11px,0.85vw,14px)] font-extrabold text-[#FCF8D0]/90 tabular-nums">
                        {isPortfolioFlipped
                          ? '↻ Replay'
                          : safeIndex === totalCards - 1
                            ? `${safeIndex + 1}/${totalCards} → Objectives`
                            : `${safeIndex + 1}/${totalCards}`}
                      </span>
                    </div>

                    {/* Dominant Clean Packaging Photography */}
                    <div
                      className={`relative flex-1 min-h-0 w-full overflow-hidden ${getPackagingBackdropClass(
                        activeCard.id
                      )}`}
                    >
                      <img
                        src={activeCard.imageSrc}
                        alt={activeCard.imageAlt}
                        referrerPolicy="no-referrer"
                        className={getPackagingImageClass(activeCard.id)}
                      />
                    </div>

                    {/* Crisp Format & Channel Footer */}
                    <div className="shrink-0 border-t border-[#D9D2C4]/80 bg-white px-[clamp(14px,1.35vw,22px)] py-[clamp(7px,0.85vh,11px)]">
                      <p className="text-[clamp(10px,min(0.8vw,1.35vh),13px)] font-extrabold uppercase tracking-wider text-[#5D6556]">
                        {activeCard.channelTag}
                      </p>
                      <h3 className="mt-0.5 font-display text-[clamp(14.5px,min(1.22vw,2.05vh),20px)] font-black leading-tight text-[#3C7424]">
                        {activeCard.formatName}
                      </h3>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </button>
          </div>
        </motion.section>
      </div>

      {/* BOTTOM KEY TAKEAWAY BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center gap-[clamp(12px,1.3vw,22px)] rounded-xl border-2 border-[#3C7424] bg-[#FCF8D0] px-[clamp(16px,1.6vw,28px)] py-[clamp(8px,1.05vh,14px)] kt-card-shadow"
      >
        <img
          src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
          alt="35 Tràng Tiền postmark stamp"
          referrerPolicy="no-referrer"
          className="h-[clamp(40px,4.6vh,56px)] w-[clamp(40px,4.6vh,56px)] shrink-0 object-contain opacity-90 -rotate-6"
        />
        <p className="text-[clamp(14px,min(1.25vw,2.1vh),21px)] font-bold leading-[1.28] text-[#1F2419]">
          <span className="mr-2.5 font-black uppercase tracking-wide text-[#3C7424]">
            Key Takeaway:
          </span>
          {keyTakeaway}
        </p>
      </motion.div>
    </div>
  );
}
