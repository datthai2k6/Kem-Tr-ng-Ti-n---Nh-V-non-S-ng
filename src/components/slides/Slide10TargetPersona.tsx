import { motion } from 'motion/react';
import { SLIDE_10_DATA, type PersonaPillarCard } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

function PersonaPillarBlock({
  pillar,
  compact = false,
}: {
  pillar: PersonaPillarCard;
  compact?: boolean;
}) {
  return (
    <article
      className={`relative flex flex-col ${
        compact ? 'pt-[clamp(11px,1.2vh,15px)]' : 'pt-[clamp(13px,1.4vh,18px)]'
      }`}
    >
      {/* Overlapping Deep Forest Green Ribbon Header */}
      <div
        className={`relative z-10 ml-[clamp(14px,1.15vw,20px)] inline-flex self-start rounded-md border border-[#FCF8D0]/30 bg-[#3C7424] shadow-[0_6px_14px_rgba(10,28,12,0.34)] ${
          compact
            ? '-mb-[clamp(11px,1.2vh,15px)] px-[clamp(12px,1.1vw,18px)] py-[clamp(4px,0.5vh,7px)]'
            : '-mb-[clamp(13px,1.4vh,18px)] px-[clamp(13px,1.15vw,20px)] py-[clamp(5px,0.6vh,8px)]'
        }`}
      >
        <h2 className="font-display text-[clamp(14.5px,min(1.22vw,2.05vh),18.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
          {pillar.ribbonTitle}
        </h2>
      </div>

      {/* Warm Off-White Paper Card Body */}
      <div
        className={`rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] shadow-[0_12px_28px_rgba(8,22,10,0.36)] ${
          compact
            ? 'px-[clamp(15px,1.35vw,22px)] pt-[clamp(18px,2vh,26px)] pb-[clamp(11px,1.25vh,16px)]'
            : 'px-[clamp(16px,1.45vw,24px)] pt-[clamp(22px,2.5vh,32px)] pb-[clamp(16px,2vh,26px)]'
        }`}
      >
        <ul
          className={`flex flex-col ${
            compact
              ? 'gap-[clamp(6px,0.8vh,11px)]'
              : 'gap-[clamp(9px,1.25vh,16px)]'
          }`}
        >
          {pillar.bullets.map((bullet) => (
            <li
              key={bullet.lead}
              className={`flex items-start gap-2.5 text-[clamp(15px,min(1.2vw,2.08vh),18.5px)] text-[#2C3326] ${
                compact ? 'leading-[1.28]' : 'leading-[1.35]'
              }`}
            >
              <span
                aria-hidden="true"
                className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full bg-[#3C7424]"
              />
              <span>
                <strong className="font-extrabold text-[#1F2419]">
                  {bullet.lead}
                </strong>{' '}
                <span className="font-medium">{bullet.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Slide10TargetPersona() {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    bgImageSrc,
    personaHero,
    pillars,
    consumerInsight,
  } = SLIDE_10_DATA;

  const leftPillars = pillars.filter((p) => p.column === 'left');
  const rightPillars = pillars.filter((p) => p.column === 'right');

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(6px,0.8vh,12px)] px-[clamp(18px,1.8vw,34px)] pt-[clamp(10px,1.15vh,16px)] pb-0">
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/40 via-[#123819]/20 to-[#071A0A]/46" />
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

      {/* BODY: 3-COLUMN LAYOUT (31.5fr Persona Cards | 35.5fr Hero & Portrait | 33fr Cards + Insight) */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,31.5fr)_minmax(0,35.5fr)_minmax(0,33fr)] gap-[clamp(12px,1.35vw,22px)] items-stretch pt-[clamp(2px,0.4vh,8px)]">
        {/* LEFT COLUMN: 1. WHO THEY ARE + 2. WHAT THEY LIKE */}
        <motion.section
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          aria-label="Who They Are and What They Like"
          className="flex min-h-0 flex-col justify-center gap-[clamp(14px,1.8vh,22px)] pb-[clamp(10px,1.3vh,18px)]"
        >
          <PersonaPillarBlock pillar={leftPillars[0]} />
          <PersonaPillarBlock pillar={leftPillars[1]} />
        </motion.section>

        {/* CENTER COLUMN: ENLARGED EDITORIAL HERO LOCKUP + HERITAGE ARCH FRAME + EXPANDED PORTRAIT */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          aria-label="Minh Anh Target Persona Portrait"
          className="relative flex min-w-0 min-h-0 flex-col items-center justify-between gap-[clamp(6px,0.9vh,12px)]"
        >
          {/* Enlarged Hero Heading Lockup */}
          <div className="relative z-20 flex shrink-0 flex-col items-center text-center">
            <span className="text-[clamp(16px,min(1.4vw,2.2vh),22px)] font-bold uppercase tracking-[0.18em] text-[#FCF8D0]/90 drop-shadow-[1px_1px_0_rgba(8,22,10,0.85)]">
              {personaHero.kickerTop}
            </span>
            <p className="font-script text-[clamp(46px,min(4.4vw,7vh),72px)] font-bold leading-[0.86] text-[#F3C45B] drop-shadow-[3px_4px_0_rgba(10,32,14,0.92)]">
              {personaHero.scriptMiddle}
            </p>
            <p className="mt-0.5 font-display text-[clamp(23px,min(2.25vw,3.65vh),36px)] font-black tracking-[0.1em] uppercase leading-none text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(10,32,14,0.94)]">
              {personaHero.boldBottom}
            </p>
            <div className="mt-[clamp(4px,0.55vh,7px)] flex flex-col items-center text-[clamp(13px,min(1.06vw,1.72vh),16px)] font-bold leading-snug text-[#EBF3DF] drop-shadow-[1px_1px_0_rgba(8,22,10,0.88)]">
              <span>{personaHero.profileName}</span>
              <span className="text-[#FCF8D0]">{personaHero.profileRole}</span>
            </div>
          </div>

          {/* Portrait Stage with Custom Double-Lined Heritage Gold & Emerald Arch Frame */}
          <div className="relative flex-1 min-h-0 w-full">
            {/* Outer Gold-Bordered Heritage Arch Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[9%] bottom-0 top-[2%] rounded-t-[999px] border-2 border-[#F3C45B]/70 bg-gradient-to-b from-[#2E611B]/80 via-[#19421B]/65 to-[#0D2710]/85 shadow-[0_18px_38px_rgba(4,14,6,0.55)]"
            >
              {/* Inner Cream Hairline Arch */}
              <div className="absolute inset-[7px] bottom-0 rounded-t-[999px] border border-[#FCF8D0]/35" />

              {/* Warm Golden Radial Portrait Halo */}
              <div className="absolute inset-0 rounded-t-[999px] bg-[radial-gradient(circle_at_50%_40%,rgba(243,196,91,0.28),rgba(252,248,208,0.06)_48%,transparent_72%)]" />

              {/* Delicate Top Apex Diamond Emblem */}
              <svg
                viewBox="0 0 40 20"
                className="absolute left-1/2 top-[3.5%] h-[14px] w-[28px] -translate-x-1/2 fill-none stroke-[#F3C45B]"
              >
                <polygon
                  points="20,2 26,10 20,18 14,10"
                  strokeWidth="1.5"
                  fill="rgba(243,196,91,0.22)"
                />
                <line x1="2" y1="10" x2="11" y2="10" strokeWidth="1.2" />
                <line x1="29" y1="10" x2="38" y2="10" strokeWidth="1.2" />
              </svg>
            </div>

            {/* Minh Anh Transparent Portrait Cutout Anchored Flush to Bottom Navigator */}
            <div className="relative z-10 h-full w-full overflow-hidden">
              <img
                src={personaHero.portraitSrc}
                alt={personaHero.portraitAlt}
                referrerPolicy="no-referrer"
                className="absolute bottom-0 left-1/2 h-[107%] w-full -translate-x-1/2 translate-y-[6.75%] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(4,14,6,0.68)]"
              />
            </div>
          </div>
        </motion.section>

        {/* RIGHT COLUMN: 3. WHAT THEY THINK + 4. WHAT THEY USUALLY DO + CONSUMER INSIGHT */}
        <motion.section
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          aria-label="What They Think, What They Usually Do, and Consumer Insight"
          className="flex min-h-0 flex-col justify-between gap-[clamp(8px,1vh,14px)] pb-[clamp(10px,1.2vh,16px)] pt-[clamp(2px,0.3vh,6px)]"
        >
          <div className="flex flex-col gap-[clamp(8px,1vh,14px)]">
            <PersonaPillarBlock pillar={rightPillars[0]} compact />
            <PersonaPillarBlock pillar={rightPillars[1]} compact />
          </div>

          {/* Highlighted Consumer Insight Card */}
          <article className="relative flex flex-col pt-[clamp(11px,1.2vh,15px)]">
            <div className="relative z-10 ml-[clamp(14px,1.15vw,20px)] -mb-[clamp(11px,1.2vh,15px)] inline-flex self-start rounded-md border border-[#FCF8D0]/45 bg-[#8A5A1E] px-[clamp(12px,1.1vw,18px)] py-[clamp(4px,0.5vh,7px)] shadow-[0_6px_14px_rgba(10,28,12,0.34)]">
              <h2 className="font-display text-[clamp(14.5px,min(1.22vw,2.05vh),18.5px)] font-black uppercase tracking-wide text-[#FCF8D0]">
                {consumerInsight.ribbonTitle}
              </h2>
            </div>

            <div className="rounded-2xl border-2 border-[#D99B26] bg-[#FCF8D0] px-[clamp(14px,1.25vw,20px)] pt-[clamp(18px,2vh,26px)] pb-[clamp(11px,1.25vh,16px)] shadow-[0_12px_28px_rgba(8,22,10,0.4)]">
              <div className="flex items-stretch gap-[clamp(10px,0.9vw,14px)]">
                <span
                  aria-hidden="true"
                  className="my-0.5 w-[3.5px] shrink-0 rounded-full bg-[#9C661A]"
                />
                <p className="text-[clamp(15px,min(1.2vw,2.08vh),18.5px)] font-semibold italic leading-[1.28] text-[#1F2419]">
                  {consumerInsight.quote}
                </p>
              </div>
            </div>
          </article>
        </motion.section>
      </div>
    </div>
  );
}
