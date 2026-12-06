import { AnimatePresence, motion } from 'motion/react';
import { SLIDE_7_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface Slide7ProductConceptProps {
  activeCardIndex: number;
  onNextCard: () => void;
}

export function Slide7ProductConcept({
  activeCardIndex,
  onNextCard,
}: Slide7ProductConceptProps) {
  const {
    actionTitle,
    headerLogoSrc,
    headerLogoAlt,
    bgPatternSrc,
    coverCardLogoSrc,
    coverCardLogoAlt,
    section1Title,
    section1Tag,
    conceptDefinition,
    rtbSectionTitle,
    rtbs,
    benefitsSectionTitle,
    benefitsSectionTag,
    functionalBenefits,
    emotionalBenefits,
    flavors,
  } = SLIDE_7_DATA;

  const totalCards = flavors.length + 1;
  const safeIndex = ((activeCardIndex % totalCards) + totalCards) % totalCards;
  const activeFlavor = safeIndex > 0 ? flavors[safeIndex - 1] : null;

  // Peek layer colors behind the front card to convey sequential deck depth
  const nextFlavor1 = flavors[safeIndex % flavors.length];
  const nextFlavor2 = flavors[(safeIndex + 1) % flavors.length];

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(10px,1.1vh,16px)] px-[clamp(18px,1.7vw,32px)] py-[clamp(10px,1.2vh,18px)]">
      {/* FULL-BLEED PREMIUM HERITAGE PATTERN BACKGROUND */}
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

      {/* HEADER ZONE: Nhã Vị Non Sông White Emblem + Stacked 04 Label + Title */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center gap-4"
      >
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex h-[clamp(50px,5.8vh,70px)] w-[clamp(100px,8.5vw,138px)] shrink-0 items-center justify-center overflow-hidden">
            <img
              src={headerLogoSrc}
              alt={headerLogoAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.42] object-contain mix-blend-screen brightness-110 contrast-125"
            />
          </div>
          <div className="hidden sm:block h-[clamp(34px,4vh,46px)] w-px bg-[#FCF8D0]/40" />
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

      {/* BODY: 2-COLUMN SPLIT (62fr Concept + RTBs + Benefits | 38fr Rounded Flavor Stack) */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[62fr_38fr] gap-[clamp(14px,1.5vw,26px)] items-stretch">
        {/* COLUMN 1: TOP SPLIT (Narrow Concept Definition + Consolidated RTBs) + BOTTOM BENEFITS */}
        <div className="flex min-h-0 flex-col gap-[clamp(10px,1.1vh,14px)]">
          {/* TOP ROW: Narrowed Concept Definition (44fr) + Consolidated RTBs (56fr) */}
          <div className="grid flex-[42] min-h-0 grid-cols-1 md:grid-cols-[44fr_56fr] gap-[clamp(10px,1.05vw,16px)]">
            {/* 1. Narrowed Concept Definition */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: EASE }}
              aria-label="Concept Definition"
              className="flex min-h-0 flex-col justify-between gap-[clamp(6px,0.8vh,11px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(15px,1.35vw,22px)] py-[clamp(11px,1.3vh,18px)] kt-card-shadow"
            >
              <div className="flex shrink-0 flex-col gap-0.5">
                <h2 className="font-display text-[clamp(16.5px,1.3vw,22px)] font-black leading-tight text-[#1F2419]">
                  {section1Title}
                </h2>
                <span className="text-[clamp(11.5px,0.88vw,14.5px)] font-extrabold text-[#3C7424]">
                  {section1Tag}
                </span>
              </div>
              <p className="flex-1 flex items-center text-[clamp(13.5px,min(1.12vw,1.9vh),18.5px)] font-semibold leading-[1.42] text-[#1F2419]">
                {conceptDefinition}
              </p>
            </motion.section>

            {/* 2. Consolidated Reasons to Believe (RTBs) */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease: EASE }}
              aria-label="Reasons to Believe"
              className="flex min-h-0 flex-col justify-between gap-[clamp(6px,0.75vh,10px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(15px,1.35vw,22px)] py-[clamp(11px,1.3vh,18px)] kt-card-shadow"
            >
              <h2 className="shrink-0 font-display text-[clamp(16.5px,1.3vw,22px)] font-black leading-tight text-[#1F2419]">
                {rtbSectionTitle}
              </h2>

              <div className="flex flex-1 min-h-0 flex-col justify-between gap-[clamp(5px,0.65vh,9px)]">
                {rtbs.map((rtb) => (
                  <div
                    key={rtb.number}
                    className="flex flex-1 min-h-0 items-center gap-[clamp(10px,0.95vw,14px)] rounded-xl border border-[#D9D2C4]/90 bg-white px-[clamp(11px,1vw,16px)] py-[clamp(5px,0.6vh,9px)]"
                  >
                    <span className="shrink-0 font-condensed text-[clamp(21px,min(1.85vw,3vh),28px)] leading-none text-[#3C7424] tabular-nums">
                      {rtb.number}
                    </span>
                    <h3 className="min-w-0 flex-1 text-[clamp(12.5px,min(1.04vw,1.76vh),17px)] font-extrabold leading-[1.28] text-[#1F2419]">
                      {rtb.title}
                    </h3>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* BOTTOM ROW: Full-Width 3. Consumer Benefits & Future Desire */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.11, ease: EASE }}
            aria-label="Consumer Benefits and Future Desire"
            className="flex flex-[58] min-h-0 flex-col justify-between gap-[clamp(7px,0.85vh,11px)] rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(16px,1.45vw,24px)] py-[clamp(10px,1.2vh,16px)] kt-card-shadow"
          >
            <div className="flex shrink-0 flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-[clamp(17px,1.38vw,23px)] font-black text-[#1F2419]">
                {benefitsSectionTitle}
              </h2>
              <span className="text-[clamp(12px,0.95vw,15.5px)] font-extrabold text-[#3C7424] whitespace-nowrap">
                {benefitsSectionTag}
              </span>
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-2 gap-[clamp(10px,1.05vw,16px)]">
              {/* Functional Benefits */}
              <div className="flex min-h-0 flex-col justify-start gap-[clamp(6px,0.85vh,12px)] rounded-xl border border-[#D9D2C4]/90 bg-white px-[clamp(14px,1.25vw,20px)] py-[clamp(10px,1.15vh,16px)]">
                <h3 className="shrink-0 font-display text-[clamp(13.5px,min(1.08vw,1.82vh),18px)] font-black uppercase tracking-wide text-[#3C7424]">
                  Functional Benefits
                </h3>
                <ul className="flex flex-1 flex-col justify-center gap-[clamp(8px,1.05vh,14px)]">
                  {functionalBenefits.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-2.5 text-[clamp(13px,min(1.08vw,1.82vh),17.5px)] leading-[1.36] text-[#1F2419]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full bg-[#3C7424]"
                      />
                      <p>
                        <strong className="font-extrabold text-[#1F2419]">
                          {item.title}:
                        </strong>{' '}
                        <span className="font-semibold text-[#3C4830]">
                          {item.description}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emotional Benefits & Future Desire */}
              <div className="flex min-h-0 flex-col justify-start gap-[clamp(6px,0.85vh,12px)] rounded-xl border border-[#3C7424]/30 bg-[#F2F7EE] px-[clamp(14px,1.25vw,20px)] py-[clamp(10px,1.15vh,16px)]">
                <h3 className="shrink-0 font-display text-[clamp(13.5px,min(1.08vw,1.82vh),18px)] font-black uppercase tracking-wide text-[#3C7424]">
                  Emotional &amp; Future Desire
                </h3>
                <ul className="flex flex-1 flex-col justify-center gap-[clamp(10px,1.35vh,18px)]">
                  {emotionalBenefits.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-2.5 text-[clamp(13px,min(1.08vw,1.82vh),17.5px)] leading-[1.38] text-[#1F2419]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full bg-[#6E9435]"
                      />
                      <p>
                        <strong className="font-extrabold text-[#1F2419]">
                          {item.title}:
                        </strong>{' '}
                        <span className="font-semibold text-[#3C4830]">
                          {item.description}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>
        </div>

        {/* COLUMN 2: CLASSIC ROUNDED-RECTANGLE SEQUENTIAL FLAVOR DECK */}
        <motion.section
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          aria-label="Nhã Vị Non Sông Flavor Card Stack"
          className="relative flex min-h-0 flex-col items-center justify-center py-[clamp(4px,0.6vh,10px)] pl-[clamp(4px,0.5vw,10px)] pr-[clamp(16px,1.6vw,26px)]"
        >
          <div className="relative h-full w-full min-h-[340px]">
            {/* Background Stack Layer 2 (Backmost Edge Peek) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[16px] translate-y-[10px] rotate-[3.2deg] rounded-3xl border-[5px] border-[#FCF8D0]/80 shadow-[0_14px_30px_rgba(10,24,12,0.34)]"
              style={{ backgroundColor: nextFlavor2.bannerBg }}
            />

            {/* Background Stack Layer 1 (Mid Edge Peek) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[8px] translate-y-[5px] rotate-[1.6deg] rounded-3xl border-[5px] border-[#FCF8D0]/95 shadow-[0_16px_36px_rgba(10,24,12,0.38)]"
              style={{ backgroundColor: nextFlavor1.bannerBg }}
            />

            {/* Permanent Outer Button: Never unmounts during transition so mouse/pointer clicks always work reliably */}
            <button
              type="button"
              onClick={onNextCard}
              aria-label={
                activeFlavor
                  ? `${activeFlavor.name} (${activeFlavor.region}) — click to advance to next flavor`
                  : 'Nhã Vị Non Sông cover card — click to reveal first flavor'
              }
              className="group relative z-20 flex h-full w-full cursor-pointer touch-manipulation flex-col rounded-3xl bg-[#FCF8D0] p-[clamp(6px,0.55vw,10px)] text-left shadow-[0_22px_48px_rgba(8,22,10,0.52)] transition-transform duration-150 hover:scale-[1.012] active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
            >
              <div className="pointer-events-none relative h-full w-full overflow-hidden rounded-[18px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={safeIndex}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    className="pointer-events-none flex h-full w-full flex-col"
                  >
                    {activeFlavor === null ? (
                      /* TOP COVER CARD (Index 0): Seamless Forest Green + Centered Unclipped Gold Emblem */
                      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#144E1A_0%,#0B360E_68%,#062208_100%)] px-[clamp(14px,1.5vw,24px)] py-[clamp(18px,2.2vh,32px)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-[0.14]"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(252, 248, 208, 0.32) 1px, transparent 1px)',
                            backgroundSize: '14px 14px',
                          }}
                        />
                        <img
                          src={coverCardLogoSrc}
                          alt={coverCardLogoAlt}
                          referrerPolicy="no-referrer"
                          className="relative z-10 h-full w-full object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      /* FLAVOR CARDS (Index 1..4): Regional Banner + Big Scoop + Region & Name */
                      <div className="flex h-full min-h-0 w-full flex-col bg-[#EAEAEA]">
                        {/* Bold Full Regional Banner Title */}
                        <div
                          style={{ backgroundColor: activeFlavor.bannerBg }}
                          className="flex shrink-0 items-center justify-between gap-3 px-[clamp(14px,1.4vw,22px)] py-[clamp(10px,1.25vh,16px)]"
                        >
                          <span className="font-condensed text-[clamp(22px,min(2.1vw,3.5vh),36px)] leading-none tracking-wide text-[#FCF8D0] drop-shadow-[2px_2px_0_rgba(31,36,25,0.45)]">
                            {activeFlavor.shortTitle}
                          </span>
                          <span className="shrink-0 font-display text-[clamp(11px,0.85vw,14px)] font-extrabold text-[#FCF8D0]/85 tabular-nums">
                            {safeIndex}/{flavors.length}
                          </span>
                        </div>

                        {/* Large Dominant Wooden-Spoon Ice Cream Scoop */}
                        <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#EAEAEA]">
                          <img
                            src={activeFlavor.scoopSrc}
                            alt={activeFlavor.scoopAlt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full scale-[1.24] origin-[24%_28%] object-cover object-[52%_44%] transition-transform duration-300 group-hover:scale-[1.29]"
                          />
                        </div>

                        {/* Clean White Footer: Region + Full Flavor Name */}
                        <div className="shrink-0 border-t border-[#D9D2C4]/80 bg-white px-[clamp(16px,1.5vw,24px)] py-[clamp(11px,1.35vh,18px)]">
                          <p className="text-[clamp(11.5px,min(0.92vw,1.6vh),15px)] font-extrabold uppercase tracking-wider text-[#5D6556]">
                            {activeFlavor.region}
                          </p>
                          <h3 className="mt-1 font-display text-[clamp(18px,min(1.5vw,2.6vh),26px)] font-black leading-tight text-[#3C7424]">
                            {activeFlavor.name}
                          </h3>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
