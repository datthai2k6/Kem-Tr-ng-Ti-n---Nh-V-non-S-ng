import { motion } from 'motion/react';
import { FILM_ASSETS } from '../../data/executiveFilmData';
import type { FilmSceneComponentProps } from './FilmScenesPartOne';

const EASE = [0.22, 1, 0.36, 1] as const;

function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/* ============================================================================
 * SCENE 04: WARM ARCHIVAL IVORY (#FAF8F2)
 * Unclipped Portrait Arch Header + Large Minh Anh Portrait + Enlarged GET/TO/BY Copy
 * ============================================================================ */
export function FilmScene4StpPositioning({
  sceneElapsedSec,
}: FilmSceneComponentProps) {
  const {
    personaData,
    strategyData,
    packagingData,
    happyMascotFeelSrc,
    happyMascotDoSrc,
    ivoryBgPattern,
  } = FILM_ASSETS;

  const statProgress = easeOutCubic((sceneElapsedSec - 1.2) / 2.4);
  const socialPct = Math.round(80 * statProgress);
  const sensoryPct = Math.round(87 * statProgress);

  return (
    <section
      aria-label="Scene 4: Target Persona and Brand Positioning"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#FAF8F2] px-[clamp(22px,3.8vw,64px)] py-[clamp(16px,2.4vh,34px)] text-[#1F2419]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
      >
        <img
          src={ivoryBgPattern}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 grid h-full max-h-[780px] w-full max-w-[1400px] grid-cols-12 items-center gap-[clamp(20px,3vw,48px)]">
        {/* LEFT FOCAL ANCHOR: Wide-Shoulder Unclipped Arch + Large Woman Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative col-span-5 flex h-full max-h-[630px] flex-col items-center justify-center"
        >
          <div className="kt-gold-sheen relative flex h-[92%] w-full max-w-[490px] flex-col items-center justify-between overflow-hidden rounded-t-[195px] rounded-b-3xl border-2 border-[#C59B27]/85 bg-gradient-to-b from-[#235229] via-[#173A1D] to-[#0D2311] px-10 pt-14 pb-0 shadow-[0_22px_50px_rgba(27,67,50,0.3)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[8px] rounded-t-[187px] rounded-b-[18px] border border-[#FCF8D0]/30"
            />

            {/* Inset Wide-Chord Portrait Header (100% Unclipped!) */}
            <div className="relative z-20 shrink-0 px-2 text-center">
              <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#F3C45B]">
                Target Persona
              </p>
              <p className="mt-1 font-script text-[clamp(26px,2.1vw,34px)] font-bold leading-tight text-[#FCF8D0] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] text-balance">
                Urban Heritage Sweet-Lovers
              </p>
              <p className="mt-1 font-display text-[14.5px] font-bold tracking-wide text-[#FAF8F2]">
                {personaData.personaHero.profileName}
              </p>
            </div>

            {/* Large Hero Woman Portrait Holding Popsicle */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex w-full flex-1 min-h-0 items-end justify-center pt-2"
            >
              <img
                src={personaData.personaHero.portraitSrc}
                alt={personaData.personaHero.portraitAlt}
                referrerPolicy="no-referrer"
                className="h-full max-h-[100%] w-auto scale-[1.06] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </div>

          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            src={happyMascotFeelSrc}
            alt="Kem Tràng Tiền joyful mascot"
            referrerPolicy="no-referrer"
            className="absolute bottom-1 left-0 z-20 h-24 w-24 object-contain drop-shadow-[0_8px_16px_rgba(31,36,25,0.22)]"
          />
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            src={happyMascotDoSrc}
            alt="Kem Tràng Tiền sharing mascot"
            referrerPolicy="no-referrer"
            className="absolute bottom-1 right-0 z-20 h-24 w-24 object-contain drop-shadow-[0_8px_16px_rgba(31,36,25,0.22)]"
          />
        </motion.div>

        {/* RIGHT EDITORIAL STACK: Enlarged Body Prose + WinMart Accessibility */}
        <div className="col-span-7 flex flex-col justify-center gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="pr-[180px]"
          >
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.18em] text-[#1B4332]">
              04 &nbsp;·&nbsp; STP &amp; Strategic Repositioning
            </p>
            <h2 className="mt-1 font-display text-[clamp(26px,2.85vw,44px)] font-extrabold leading-[1.12] tracking-tight text-[#1B4332] text-balance">
              From Occasional Souvenir to Everyday Heritage Ritual
            </h2>
          </motion.div>

          <div className="h-px w-full bg-[#C59B27]/50" />

          {/* Sequential GET / TO / BY Strategy Pillars with 15.5px–16.5px Body Text */}
          <div className="flex flex-col gap-3">
            {strategyData.getToByPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.key}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.35 + idx * 1.1,
                  ease: EASE,
                }}
                className="flex items-start gap-4 rounded-xl border border-[#C59B27]/50 bg-[#FFFDF8] p-4 shadow-[0_8px_24px_rgba(27,67,50,0.06)]"
              >
                <span className="inline-flex w-16 shrink-0 items-center justify-center rounded-md bg-[#1B4332] py-1.5 font-display text-[14px] font-black tracking-widest text-[#F3C45B]">
                  {pillar.label}
                </span>
                <p className="text-[clamp(15px,1.12vw,16.5px)] font-semibold leading-relaxed text-[#1F2419]">
                  {pillar.copy}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Modern Retail Partners + Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            className="flex items-center justify-between gap-4 border-t border-[#C59B27]/45 pt-3.5"
          >
            <div className="flex items-center gap-3">
              <img
                src={packagingData.winMartLogoSrc}
                alt="WinMart"
                referrerPolicy="no-referrer"
                className="h-11 rounded-md border border-[#C59B27]/45 bg-white px-2.5 py-1 object-contain"
              />
              <img
                src={packagingData.winMartPlusLogoSrc}
                alt="WinMart+"
                referrerPolicy="no-referrer"
                className="h-11 rounded-md border border-[#C59B27]/45 bg-white px-2.5 py-1 object-contain"
              />
              <div>
                <p className="font-display text-[14.5px] font-extrabold text-[#1B4332]">
                  410+ WinMart / WinMart+ &amp; Flagships
                </p>
                <p className="text-[13.5px] font-medium text-[#5D6556]">
                  Dual Solo-Treat &amp; Household Take-Home Reach
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-right">
              <div>
                <p className="font-display text-[28px] font-black tabular-nums text-[#1B4332]">
                  {socialPct}%
                </p>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#5D6556]">
                  Social Discovery
                </p>
              </div>
              <div>
                <p className="font-display text-[28px] font-black tabular-nums text-[#C59B27]">
                  {sensoryPct}%
                </p>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#5D6556]">
                  Sensory Craft
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SCENE 05: DEEP BOTANICAL EMERALD (#1B4332) + ANTIQUE GOLD
 * Edge-to-Edge Photos + Split 210M Risk / 150M Legal + Larger Card Text & Dual Bars
 * ============================================================================ */
export function FilmScene5ImcInvestment({
  sceneElapsedSec,
}: FilmSceneComponentProps) {
  const {
    botanicalBg,
    imcOverviewData,
    phase1Data,
    phase2Data,
    phase3Data,
    budgetData,
  } = FILM_ASSETS;

  const ribbonProgress = easeOutCubic((sceneElapsedSec - 0.6) / 2.5);

  const pillars = [
    {
      code: 'PHASE 1 · M1–M3',
      title: 'AWARENESS · Tết Launch',
      amount: '2.91B₫',
      share: '29.57%',
      goal: '25% awareness · 8M+ views',
      heroPhoto: {
        src: phase1Data.keyHook.imageSrc,
        alt: 'Tết Hero Brand Film',
      },
      subPhotos: [
        {
          src: phase1Data.supportingActivities[0].imageSrc,
          alt: 'OOH & Mall DOOH',
        },
        {
          src: phase1Data.supportingActivities[2].imageSrc,
          alt: 'In-store tasting',
        },
      ],
      notes: 'Hero Tết film, city OOH/DOOH, macro KOLs & flagship samplings',
    },
    {
      code: 'PHASE 2 · M4–M7',
      title: 'ENGAGE · 30/4 & Summer',
      amount: '2.92B₫',
      share: '29.67%',
      goal: '220K+ new buyers · 700K+ units',
      heroPhoto: {
        src: phase2Data.keyHooks[0].imageSrc,
        alt: 'Dinh Độc Lập 30/4 Cart',
      },
      subPhotos: [
        { src: phase2Data.keyHooks[1].imageSrc, alt: '35°C+ Weather DOOH' },
        {
          src: phase2Data.supportingActivities[0].imageSrc,
          alt: '450g Tub & Keychains',
        },
      ],
      notes: 'Dinh Độc Lập carts, 35°C+ weather DOOH & 450g blind-bag promos',
    },
    {
      code: 'PHASE 3 · M8–M12',
      title: 'AMPLIFY · 2/9 & Mid-Autumn',
      amount: '1.70B₫',
      share: '17.29%',
      goal: '40% awareness · 35% 450g tubs',
      heroPhoto: {
        src: phase3Data.supportingActivities[0].imageSrc,
        alt: 'Mid-Autumn Family UGC',
      },
      subPhotos: [
        { src: phase3Data.keyHook.imageSrc, alt: 'Ba Đình 2/9 Flag Cart' },
        {
          src: phase3Data.supportingActivities[2].imageSrc,
          alt: 'WinMart Evening Receipt',
        },
      ],
      notes: 'Ba Đình carts, #TrangTienTrungThu UGC & 10k₫ evening vouchers',
    },
  ];

  return (
    <section
      aria-label="Scene 5: 12-Month IMC Plan and Budget"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1B4332] px-[clamp(22px,3.4vw,56px)] py-[clamp(14px,2.2vh,28px)] text-[#FAF8F2]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={botanicalBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A220E]/82 via-[#1B4332]/76 to-[#071A0A]/88" />
      </div>

      <div className="relative z-10 flex h-full max-h-[780px] w-full max-w-[1400px] flex-col justify-between gap-3">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C59B27]/50 pb-3 pr-[195px]"
        >
          <div>
            <p className="font-display text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#F3C45B]">
              05 &nbsp;·&nbsp; 12-Month IMC Master Plan &amp; Investment
            </p>
            <h2 className="mt-0.5 font-display text-[clamp(25px,2.6vw,42px)] font-extrabold leading-[1.12] text-[#FAF8F2] text-balance">
              Big Idea:{' '}
              <span className="text-[#F3C45B]">
                “{imcOverviewData.bigIdeaCopy}”
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-right">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#FAF8F2]/80">
                IMC Execution (76.53%)
              </p>
              <p className="font-display text-[19px] font-black tabular-nums text-[#FCF8D0]">
                {budgetData.headerTotals.imcValue}
              </p>
            </div>
            <div className="h-8 w-px bg-[#C59B27]/45" />
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#F3C45B]">
                Total Plan Capital
              </p>
              <p className="font-display text-[21px] font-black tabular-nums text-[#F3C45B]">
                {budgetData.headerTotals.totalValue}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 3 Edge-to-Edge Photo IMC Phase Columns + 1 Ops Backbone Column */}
        <div className="grid flex-1 min-h-0 grid-cols-12 gap-3.5">
          {pillars.map((p, idx) => (
            <motion.article
              key={p.code}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.14 + idx * 0.15,
                ease: EASE,
              }}
              className="kt-gold-sheen relative col-span-3 flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#C59B27]/65 bg-[#0F2A16]/92 p-3.5"
            >
              <div className="shrink-0">
                <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F3C45B]">
                  {p.code}
                </p>
                <h3 className="mt-0.5 font-display text-[17px] font-extrabold leading-tight text-[#FAF8F2]">
                  {p.title}
                </h3>
                <div className="mt-1.5 flex items-baseline justify-between border-y border-[#C59B27]/30 py-1">
                  <span className="font-display text-[21px] font-black tabular-nums text-[#F3C45B]">
                    {p.amount}
                  </span>
                  <span className="text-[12.5px] font-bold tabular-nums text-[#FAF8F2]/85">
                    {p.share} share
                  </span>
                </div>
              </div>

              <div className="my-2 grid flex-1 min-h-[110px] grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-xl">
                <div className="col-span-2 row-span-1 overflow-hidden rounded-t-lg border border-[#C59B27]/35">
                  <img
                    src={p.heroPhoto.src}
                    alt={p.heroPhoto.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                {p.subPhotos.map((sub) => (
                  <div
                    key={sub.alt}
                    className="col-span-1 row-span-1 overflow-hidden rounded-b-lg border border-[#C59B27]/35"
                  >
                    <img
                      src={sub.src}
                      alt={sub.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="shrink-0 space-y-1 border-t border-[#C59B27]/30 pt-2">
                <p className="font-display text-[13.5px] font-extrabold text-[#FCF8D0]">
                  Goal: {p.goal}
                </p>
                <p className="text-[13px] font-medium leading-snug text-[#FAF8F2]/88">
                  {p.notes}
                </p>
              </div>
            </motion.article>
          ))}

          {/* Card 4: Ops, R&D & Logistics */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: EASE }}
            className="col-span-3 flex min-h-0 flex-col justify-between rounded-2xl border border-[#C59B27]/65 bg-[#FAF8F2] p-3.5 text-[#1F2419]"
          >
            <div>
              <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#B83A2D]">
                NON-MKT BACKBONE · M1–M12
              </p>
              <h3 className="mt-0.5 font-display text-[17px] font-extrabold leading-tight text-[#1B4332]">
                Ops, R&amp;D &amp; Logistics
              </h3>
              <div className="mt-1.5 flex items-baseline justify-between border-y border-[#C59B27]/35 py-1">
                <span className="font-display text-[21px] font-black tabular-nums text-[#1B4332]">
                  2.31B₫
                </span>
                <span className="text-[12.5px] font-bold tabular-nums text-[#5D6556]">
                  23.47% share
                </span>
              </div>
            </div>

            <div className="my-1.5 flex flex-1 flex-col justify-center gap-2 text-[13.5px]">
              {[
                { label: 'Cold-Chain Logistics (-20°C)', val: '1.20B VND' },
                { label: 'Facility & 60 WinMart Freezers', val: '450M VND' },
                { label: '4-Flavor R&D & Lab QA', val: '300M VND' },
                { label: 'Legal & Compliance', val: '150M VND' },
                {
                  label: '10% Risk Reserve',
                  val: '210M VND',
                  isReserve: true,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between gap-2 border-b pb-1.5 ${
                    row.isReserve
                      ? 'border-[#B83A2D]/35 text-[#B83A2D]'
                      : 'border-[#C59B27]/25 text-[#1F2419]'
                  }`}
                >
                  <span className={row.isReserve ? 'font-bold' : 'font-semibold'}>
                    {row.label}
                  </span>
                  <span
                    className={`shrink-0 font-display font-extrabold tabular-nums ${
                      row.isReserve ? 'text-[#B83A2D]' : 'text-[#1B4332]'
                    }`}
                  >
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            <p className="shrink-0 text-[13px] font-semibold leading-snug text-[#5D6556]">
              Ensures zero cold-chain gaps across 410+ WinMart/WinMart+ &amp; flagship stores.
            </p>
          </motion.article>
        </div>

        {/* Dual Animated Proportional Budget Bars */}
        <div className="grid shrink-0 grid-cols-2 gap-5 rounded-xl border border-[#C59B27]/40 bg-[#0B2210]/90 px-4 py-2.5">
          <div>
            <div className="mb-1 flex items-center justify-between text-[13.5px] font-bold text-[#FCF8D0]">
              <span>IMC Execution</span>
              <span className="tabular-nums text-[#F3C45B]">
                7.53B VND · 76.5%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#163D1F]">
              <div
                style={{ width: `${76.5 * ribbonProgress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#5E9C4F] to-[#F3C45B]"
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[13.5px] font-bold text-[#FCF8D0]">
              <span>Operations &amp; 10% Risk</span>
              <span className="tabular-nums text-[#FCF8D0]">
                2.31B VND · 23.5%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#163D1F]">
              <div
                style={{ width: `${23.5 * ribbonProgress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#C59B27] to-[#FCF8D0]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SCENE 06: EXECUTIVE SUMMARY FINALE BOARD (3-COLUMN BENTO GRID)
 * Zero Empty Voids · Enlarged Product & Portrait Visuals · Desired Stage · Metric Blocks
 * ============================================================================ */
export interface FilmScene6Props extends FilmSceneComponentProps {
  isBoardSettled?: boolean;
  onReplaySummary?: () => void;
  onNextSlide?: () => void;
}

export function FilmScene6ExecutiveSummary({
  isBoardSettled = false,
  onReplaySummary,
  onNextSlide,
}: FilmScene6Props) {
  const {
    cover,
    greenLogoSrc,
    botanicalBg,
    productData,
    packagingData,
    personaData,
    strategyData,
    phase1Data,
    phase2Data,
    phase3Data,
    happyMascotThinkSrc,
    happyMascotFeelSrc,
    happyMascotDoSrc,
  } = FILM_ASSETS;

  const desiredStages = [
    {
      label: 'BRAND',
      copy: 'Vietnam’s nationwide heritage ice cream uniting 1958 craft with MT/CVS scale.',
      mascot: greenLogoSrc,
    },
    {
      label: 'THINK',
      copy: 'Smooth, lightly sweet regional flavors right at the store down the street.',
      mascot: happyMascotThinkSrc,
    },
    {
      label: 'FEEL',
      copy: 'Comforted, excited & proud sharing a modern Vietnamese craft icon.',
      mascot: happyMascotFeelSrc,
    },
    {
      label: 'DO',
      copy: 'Grab sticks & tubs at WinMart for daily cravings & bring 450g boxes home.',
      mascot: happyMascotDoSrc,
    },
  ];

  const timelineNodes = [
    {
      phase: 'Phase 1: M1–M3',
      title: 'Awareness · Tết Launch',
      budget: '2.91B₫',
      thumb: phase1Data.keyHook.imageSrc,
      bullets: [
        '25% awareness & 8M+ views',
        'Tết Hero Film, OOH & sampling',
      ],
    },
    {
      phase: 'Phase 2: M4–M7',
      title: 'Engage · 30/4 & Summer',
      budget: '2.92B₫',
      thumb: phase2Data.keyHooks[0].imageSrc,
      bullets: [
        '220K+ buyers & 700K+ units',
        'Dinh Độc Lập carts & 35°C DOOH',
      ],
    },
    {
      phase: 'Phase 3: M8–M12',
      title: 'Amplify · 2/9 & Autumn',
      budget: '1.70B₫',
      thumb: phase3Data.supportingActivities[0].imageSrc,
      bullets: [
        '40% awareness & 35% 450g mix',
        'Ba Đình carts & Autumn UGC',
      ],
    },
    {
      phase: 'Backbone: M1–M12',
      title: 'Ops, R&D & Cold-Chain',
      budget: '2.31B₫',
      thumb: packagingData.packagingCards[2].imageSrc,
      bullets: [
        '-20°C cold-chain across 410+ MT',
        'R&D, QA, 60 freezers & 10% risk',
      ],
    },
  ];

  return (
    <section
      aria-label="Scene 6: Comprehensive Executive Summary Finale"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#143B1B] px-[clamp(14px,1.8vw,28px)] py-[clamp(8px,1.1vh,14px)] text-[#1F2419]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={botanicalBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F2E14]/84 via-[#1B4332]/76 to-[#0B210E]/90" />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1560px] flex-col justify-between gap-[clamp(8px,1vh,12px)]">
        {/* OVERLAP-FREE 3-ZONE HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid shrink-0 grid-cols-12 items-center gap-3"
        >
          <div className="col-span-3 flex items-center gap-3">
            <img
              src={cover.logoSrc}
              alt={cover.logoAlt}
              referrerPolicy="no-referrer"
              className="h-[clamp(40px,5.2vh,58px)] w-auto object-contain drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div className="col-span-5 flex items-center justify-center">
            <div className="inline-flex items-center gap-3.5 rounded-xl border border-[#F3C45B]/85 bg-gradient-to-r from-[#0C290F] via-[#18481D] to-[#0C290F] px-6 py-1.5 shadow-[0_10px_24px_rgba(4,14,6,0.45)]">
              <span className="font-script text-[clamp(26px,min(2.35vw,3.9vh),40px)] font-bold leading-none text-[#F3C45B] drop-shadow-[2px_3px_0_rgba(10,32,14,0.92)]">
                Executive
              </span>
              <span aria-hidden="true" className="h-6 w-px bg-[#F3C45B]/55" />
              <span className="font-display text-[clamp(16px,min(1.48vw,2.5vh),25px)] font-black uppercase tracking-[0.16em] text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(10,32,14,0.92)]">
                Summary
              </span>
            </div>
          </div>

          <div className="col-span-4 flex items-center justify-end gap-2">
            {isBoardSettled && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex items-center gap-2.5"
              >
                {onReplaySummary && (
                  <button
                    type="button"
                    onClick={onReplaySummary}
                    className="cursor-pointer rounded-full border border-[#F3C45B]/75 bg-[#0D2912]/92 px-4 py-1.5 font-display text-[13px] font-bold text-[#FCF8D0] shadow-md transition-colors hover:border-[#F3C45B] hover:bg-[#1B4332] hover:text-[#F3C45B]"
                  >
                    Replay Summary
                  </button>
                )}
                {onNextSlide && (
                  <button
                    type="button"
                    onClick={onNextSlide}
                    className="cursor-pointer rounded-full bg-gradient-to-r from-[#C59B27] to-[#E6BD4F] px-4 py-1.5 font-display text-[13px] font-black text-[#143319] shadow-md transition-transform hover:scale-[1.02]"
                  >
                    Thank You →
                  </button>
                )}
              </motion.div>
            )}
          </div>
        </motion.header>

        {/* MIDDLE 3-COLUMN BENTO GRID: SCALED VISUALS & METRIC DENSITY */}
        <div className="grid flex-1 min-h-0 grid-cols-12 items-stretch gap-[clamp(10px,1.2vw,18px)]">
          {/* BENTO 1: BRAND STRATEGY & CRAFT SHOWCASE */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="col-span-4 flex min-h-0 flex-col justify-between gap-[clamp(6px,0.9vh,10px)] overflow-hidden rounded-2xl border border-[#C59B27]/80 bg-[#FAF8F2] px-[clamp(14px,1.35vw,20px)] py-[clamp(10px,1.2vh,15px)] shadow-[0_18px_40px_rgba(4,14,6,0.42)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="bg-[#1B4332] px-2.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-[#FCF8D0]">
                  Brand &amp; Craft
                </span>
                <img
                  src={greenLogoSrc}
                  alt="Kem Tràng Tiền Since 1958"
                  referrerPolicy="no-referrer"
                  className="h-[clamp(24px,3.2vh,32px)] w-auto object-contain"
                />
              </div>
              <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#5D6556]">
                {strategyData.getToByPromptTitle ? '1958 Heritage' : 'Since 1958'}
              </span>
            </div>

            <div className="shrink-0">
              <h3 className="font-display text-[clamp(15px,min(1.4vw,2.25vh),21px)] font-black leading-tight text-[#1B4332]">
                REPOSITIONING{' '}
                <span className="text-[#C59B27]">&amp; PRODUCT DEV</span>
              </h3>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5D6556]">
                  Line:
                </span>
                <span className="font-script text-[clamp(24px,min(2.15vw,3.4vh),34px)] font-bold leading-none text-[#1B4332]">
                  Nhã Vị Non Sông
                </span>
              </div>
            </div>

            {/* LARGE PACKAGING & 4 REGIONAL SCOOPS GALLERY */}
            <div className="flex flex-1 min-h-0 flex-col justify-center gap-2 rounded-xl border border-[#C59B27]/45 bg-[#F4EFE2]/90 p-2.5">
              <div className="grid flex-1 min-h-0 grid-cols-3 gap-2">
                {packagingData.packagingCards.map((card) => (
                  <div
                    key={card.id}
                    className="flex flex-col items-center justify-center overflow-hidden rounded-lg border border-[#C59B27]/40 bg-white p-1.5 shadow-2xs"
                  >
                    <img
                      src={card.imageSrc}
                      alt={card.formatName}
                      referrerPolicy="no-referrer"
                      className="h-full max-h-[clamp(74px,10.5vh,106px)] w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              <div className="grid shrink-0 grid-cols-4 gap-2 pt-0.5">
                {productData.flavors.map((fl) => (
                  <div key={fl.id} className="flex flex-col items-center gap-1">
                    <div className="h-[clamp(42px,5.6vh,58px)] w-[clamp(42px,5.6vh,58px)] overflow-hidden rounded-full border-2 border-[#C59B27]/80 bg-[#EDEAE2] shadow-2xs">
                      <img
                        src={fl.scoopSrc}
                        alt={fl.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full scale-[1.32] object-cover object-[42%_45%]"
                      />
                    </div>
                    <span className="max-w-full truncate text-center text-[clamp(10px,0.78vw,11.5px)] font-extrabold text-[#1B4332]">
                      {fl.name.replace('Kem ', '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* KEY MESSAGE & PRICING LADDER */}
            <div className="shrink-0 space-y-1.5 border-t border-[#C59B27]/40 pt-2">
              <div className="flex items-center justify-between gap-2">
                <span className="bg-[#B83A2D] px-2 py-0.5 font-display text-[10.5px] font-extrabold uppercase tracking-wider text-[#FAF8F2]">
                  Key Message
                </span>
                <span className="text-[clamp(11.5px,0.92vw,13.5px)] font-extrabold text-[#1B4332]">
                  Big Idea: <span className="text-[#5D6556]">Nét Xưa trong vị mới</span>
                </span>
              </div>
              <p className="font-script text-[clamp(22px,min(2vw,3.1vh),31px)] font-bold leading-[1.08] text-[#B83A2D]">
                “Giữ trọn phong vị, lưu giữ hồn di sản”
              </p>
              <p className="truncate text-[clamp(11.5px,min(0.92vw,1.48vh),13.8px)] font-extrabold tabular-nums text-[#1B4332]">
                Stick 20k · Mini 22k · Cup 30–35k · 450g Tub 60k₫
              </p>
            </div>
          </motion.article>

          {/* BENTO 2: TARGET AUDIENCE & DESIRED STAGE (NO 1958 SEAL) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
            className="col-span-4 flex min-h-0 flex-col justify-between gap-[clamp(6px,0.9vh,10px)] overflow-hidden rounded-2xl border border-[#C59B27]/80 bg-[#FAF8F2] px-[clamp(14px,1.35vw,20px)] py-[clamp(10px,1.2vh,15px)] shadow-[0_18px_40px_rgba(4,14,6,0.42)]"
          >
            {/* Top Persona & Scaled-Up Arch Portrait */}
            <div className="flex shrink-0 items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="inline-block bg-[#1B4332] px-2.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-[#FCF8D0]">
                  Target &amp; Retail
                </span>
                <h3 className="mt-1 font-display text-[clamp(14px,min(1.22vw,1.95vh),18.5px)] font-black leading-tight text-[#1B4332]">
                  Heritage Sweet-Lovers (18–35)
                </h3>
                <p className="mt-0.5 text-[clamp(11.5px,min(0.9vw,1.45vh),13.5px)] font-bold leading-snug text-[#464D3E]">
                  87% Sensory · 80% Social · 47% Light Sugar
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <img
                    src={packagingData.winMartLogoSrc}
                    alt="WinMart"
                    referrerPolicy="no-referrer"
                    className="h-[clamp(24px,3vh,30px)] rounded border border-[#C59B27]/50 bg-white px-2 py-0.5 object-contain"
                  />
                  <img
                    src={packagingData.winMartPlusLogoSrc}
                    alt="WinMart+"
                    referrerPolicy="no-referrer"
                    className="h-[clamp(24px,3vh,30px)] rounded border border-[#C59B27]/50 bg-white px-2 py-0.5 object-contain"
                  />
                  <span className="text-[clamp(11.5px,0.9vw,13.5px)] font-extrabold text-[#1B4332]">
                    410+ MT/CVS
                  </span>
                </div>
              </div>

              <div className="relative flex h-[clamp(124px,16.5vh,176px)] w-[clamp(112px,9.6vw,148px)] shrink-0 items-end justify-center overflow-hidden rounded-t-[80px] rounded-b-xl border-2 border-[#C59B27]/75 bg-gradient-to-b from-[#1E4B25] to-[#0E2613] pt-1">
                <img
                  src={personaData.personaHero.portraitSrc}
                  alt={personaData.personaHero.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="relative z-10 h-[97%] w-auto object-contain object-bottom drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>

            {/* DESIRED STAGE SECTION (Replaces Key Insights & Removes Seal) */}
            <div className="flex flex-1 min-h-0 flex-col justify-between rounded-xl border border-[#3C7424]/35 bg-white p-2.5">
              <div className="flex shrink-0 items-center justify-between border-b border-[#D9D2C4] pb-1.5">
                <span className="bg-[#3C7424] px-2.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-[#FCF8D0]">
                  Desired Stage
                </span>
                <span className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#5D6556]">
                  Brand · Think · Feel · Do
                </span>
              </div>

              <div className="mt-1.5 flex flex-1 min-h-0 flex-col justify-between gap-1.5">
                {desiredStages.map((stage) => (
                  <div
                    key={stage.label}
                    className="flex flex-1 min-h-0 items-center gap-2.5 rounded-lg border border-[#EFEAE0] bg-[#FAF8F2]/85 px-2.5 py-1"
                  >
                    <img
                      src={stage.mascot}
                      alt={stage.label}
                      referrerPolicy="no-referrer"
                      className="h-[clamp(26px,3.6vh,36px)] w-[clamp(26px,3.6vh,36px)] shrink-0 object-contain"
                    />
                    <div className="min-w-0 flex-1 leading-tight">
                      <span className="mr-1.5 inline-block font-display text-[11px] font-black uppercase tracking-wider text-[#3C7424]">
                        {stage.label}:
                      </span>
                      <span className="text-[clamp(11.5px,min(0.92vw,1.48vh),13.5px)] font-semibold text-[#1F2419]">
                        {stage.copy}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* BENTO 3: TURNAROUND METRICS & CAPITAL ALLOCATION */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
            className="col-span-4 flex min-h-0 flex-col justify-between gap-[clamp(6px,0.9vh,10px)] overflow-hidden rounded-2xl border border-[#C59B27]/80 bg-[#FAF8F2] px-[clamp(14px,1.35vw,20px)] py-[clamp(10px,1.2vh,15px)] shadow-[0_18px_40px_rgba(4,14,6,0.42)]"
          >
            <div className="flex shrink-0 items-center justify-between">
              <span className="bg-[#B83A2D] px-2.5 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-[#FAF8F2]">
                Targets &amp; Capital
              </span>
              <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#5D6556]">
                12-Month Plan
              </span>
            </div>

            {/* 2x2 High-Contrast Quantitative Metric Tiles */}
            <div className="grid flex-1 min-h-0 grid-cols-2 gap-2">
              <div className="flex flex-col justify-center rounded-xl border border-[#C59B27]/45 bg-white px-3 py-2">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#5D6556]">
                  Market Slowdown
                </p>
                <p className="mt-0.5 font-display text-[clamp(17px,min(1.5vw,2.45vh),24px)] font-black leading-tight tabular-nums text-[#1B4332]">
                  $276M → $423.4M
                </p>
                <p className="text-[11.5px] font-bold text-[#8A5A1E]">
                  +7.39% CAGR · Intense shelves
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-xl border border-[#B83A2D]/35 bg-[#FBF5F2] px-3 py-2">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#B83A2D]">
                  Share Turnaround
                </p>
                <p className="mt-0.5 font-display text-[clamp(17px,min(1.5vw,2.45vh),24px)] font-black leading-tight tabular-nums text-[#B83A2D]">
                  4.3% → 3.6% → +0.1%
                </p>
                <p className="text-[11.5px] font-bold text-[#1B4332]">
                  Reverse loss via WinMart
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-xl border border-[#3C7424]/40 bg-[#F2F7EE] px-3 py-2">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#3C7424]">
                  Buyer &amp; Unit Goal
                </p>
                <p className="mt-0.5 font-display text-[clamp(18px,min(1.65vw,2.7vh),26px)] font-black leading-tight tabular-nums text-[#1B4332]">
                  500K+ · 1.5M+
                </p>
                <p className="text-[11.5px] font-bold text-[#464D3E]">
                  New buyers &amp; units sold
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-xl border border-[#C59B27]/45 bg-[#FCF9F0] px-3 py-2">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8A5A1E]">
                  Funnel &amp; Reach
                </p>
                <p className="mt-0.5 font-display text-[clamp(18px,min(1.65vw,2.7vh),26px)] font-black leading-tight tabular-nums text-[#8A5A1E]">
                  ≥40% · 50M+
                </p>
                <p className="text-[11.5px] font-bold text-[#464D3E]">
                  Awareness &amp; impressions
                </p>
              </div>
            </div>

            {/* CAPITAL INVESTMENT PANEL */}
            <div className="shrink-0 rounded-xl border border-[#1B4332]/30 bg-[#1B4332] px-3.5 py-2.5 text-[#FAF8F2]">
              <div className="flex items-baseline justify-between border-b border-[#F3C45B]/35 pb-1.5">
                <span className="font-display text-[11.5px] font-extrabold uppercase tracking-wider text-[#FCF8D0]">
                  Total Plan Capital
                </span>
                <span className="font-display text-[clamp(20px,min(1.8vw,2.9vh),28px)] font-black tabular-nums text-[#F3C45B]">
                  9.84B₫
                </span>
              </div>

              <div className="mt-2 space-y-1.5 text-[12px] font-bold tabular-nums">
                <div>
                  <div className="flex justify-between text-[#FCF8D0]">
                    <span>IMC Execution (3 Phases)</span>
                    <span className="text-[#F3C45B]">7.53B₫ · 76.5%</span>
                  </div>
                  <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full bg-[#0F2A16]">
                    <div className="h-full w-[76.5%] rounded-full bg-gradient-to-r from-[#5E9C4F] to-[#F3C45B]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#FAF8F2]/90">
                    <span>Ops, R&amp;D &amp; 10% Risk</span>
                    <span>2.31B₫ · 23.5%</span>
                  </div>
                  <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full bg-[#0F2A16]">
                    <div className="h-full w-[23.5%] rounded-full bg-gradient-to-r from-[#C59B27] to-[#FCF8D0]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* BOTTOM HORIZONTAL TIMELINE & 4 REAL-IMAGE OBJECTIVE CARDS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
          className="flex shrink-0 flex-col gap-1.5"
        >
          <div className="grid grid-cols-[96px_1fr] items-center gap-3">
            <div className="flex justify-center">
              <span className="w-full rounded bg-[#C59B27] px-2 py-0.5 text-center font-display text-[11.5px] font-black uppercase tracking-wider text-[#143319]">
                Timeline
              </span>
            </div>
            <div className="relative grid grid-cols-4 gap-3 pt-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-8 right-8 top-[9px] h-[2px] bg-[#F3C45B]/75"
              />
              {timelineNodes.map((node) => (
                <div
                  key={node.phase}
                  className="relative flex flex-col items-center text-center"
                >
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full border-2 border-[#FCF8D0] bg-[#C59B27] shadow-[0_0_10px_rgba(243,196,91,0.7)]"
                  />
                  <p className="mt-0.5 font-display text-[clamp(12.5px,min(1vw,1.62vh),15px)] font-extrabold text-[#FCF8D0]">
                    {node.title}
                  </p>
                  <p className="text-[clamp(11px,min(0.86vw,1.42vh),13px)] font-bold tabular-nums text-[#F3C45B]">
                    {node.phase} · {node.budget}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[96px_1fr] items-stretch gap-3">
            <div className="flex items-center justify-center rounded-xl border border-[#F3C45B]/65 bg-gradient-to-b from-[#3C7424] to-[#1B4332] px-2 py-1.5 text-center">
              <span className="font-display text-[12px] font-black uppercase tracking-wider text-[#FCF8D0]">
                Objective
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {timelineNodes.map((node) => (
                <div
                  key={node.phase}
                  className="flex items-center gap-2.5 rounded-xl border border-[#F3C45B]/70 bg-[#0D2712]/88 p-2 text-[#FAF8F2]"
                >
                  <img
                    src={node.thumb}
                    alt={node.title}
                    referrerPolicy="no-referrer"
                    className="h-[clamp(50px,7vh,68px)] w-[clamp(64px,5.4vw,82px)] shrink-0 rounded-lg border border-[#F3C45B]/50 object-cover"
                  />
                  <ul className="space-y-1 text-[clamp(11.5px,min(0.9vw,1.48vh),13.8px)] font-semibold leading-snug text-[#FAF8F2]/95">
                    {node.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-1.5">
                        <span className="text-[#F3C45B]">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
