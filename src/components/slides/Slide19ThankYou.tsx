import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SLIDE_0_COVER_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface Slide19ThankYouProps {
  onReplayFilm: () => void;
  onViewReferences: () => void;
}

export function Slide19ThankYou({
  onReplayFilm,
  onViewReferences,
}: Slide19ThankYouProps) {
  const { courseMeta, logoSrc, logoAlt, botanicalBgSrc, poeticLine } =
    SLIDE_0_COVER_DATA;
  const [logoError, setLogoError] = useState(false);

  return (
    <div
      aria-label="Slide 10: Thank You and Q&A Discussion"
      className="relative z-10 flex h-full w-full flex-col items-center justify-between px-[clamp(24px,4vw,64px)] pt-[clamp(18px,2.8vh,36px)] pb-[clamp(20px,3.2vh,40px)]"
    >
      {/* FULL-BLEED BOTANICAL EMERALD ARTWORK BACKDROP (Mirrors Cover) */}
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/48 via-[#123819]/28 to-[#071A0A]/58" />
      </div>

      {/* QUIET TOP COURSE & TEAM METADATA */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center justify-center text-center"
      >
        <p className="font-display text-[clamp(11.5px,min(1vw,1.65vh),15px)] font-bold uppercase tracking-[0.16em] text-[#FCF8D0]/88 drop-shadow-[1px_1px_0_rgba(8,22,10,0.85)] text-balance">
          {courseMeta}
        </p>
      </motion.header>

      {/* CENTERPIECE: COVER-STYLE ENCLOSED DOUBLE-LINED HERITAGE GOLD ARCH */}
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
        className="relative z-10 flex flex-1 min-h-0 w-full flex-col items-center justify-center gap-[clamp(12px,2vh,22px)]"
      >
        <div className="relative flex w-[clamp(400px,46vw,720px)] max-w-[92vw] flex-1 max-h-[60vh] min-h-[290px] flex-col items-center justify-center gap-[clamp(10px,1.5vh,18px)] rounded-t-[999px] rounded-b-3xl border-2 border-[#F3C45B]/80 bg-gradient-to-b from-[#1D4E22]/90 via-[#123616]/94 to-[#0A200D]/96 px-[clamp(28px,3.6vw,56px)] pt-[clamp(34px,4.8vh,58px)] pb-[clamp(22px,3vh,38px)] shadow-[0_24px_54px_rgba(4,14,6,0.62)] text-center">
          {/* Inner Cream Hairline Arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[8px] rounded-t-[991px] rounded-b-[18px] border border-[#FCF8D0]/35"
          />

          {/* Subtle Golden Radial Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-3xl bg-[radial-gradient(circle_at_50%_52%,rgba(243,196,91,0.16),rgba(252,248,208,0.03)_46%,transparent_72%)]"
          />

          {/* Top Apex Diamond Crest (Pure CSS) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[3.4%] flex -translate-x-1/2 items-center gap-2"
          >
            <span className="h-px w-3 bg-[#F3C45B]/85" />
            <span className="h-2.5 w-2.5 rotate-45 border border-[#F3C45B] bg-[#F3C45B]/25" />
            <span className="h-px w-3 bg-[#F3C45B]/85" />
          </div>

          {/* Original Metallic Gold Crest Logo */}
          {!logoError && (
            <img
              src={logoSrc}
              alt={logoAlt}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="relative z-10 h-[clamp(90px,17vh,170px)] w-auto max-w-[78%] shrink-0 object-contain drop-shadow-[0_6px_18px_rgba(4,14,6,0.72)]"
            />
          )}

          {/* Calligraphic Thank You Headline & Q&A Invite */}
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="font-script text-[clamp(44px,min(4.8vw,7.8vh),78px)] font-bold leading-[1.05] text-[#F3C45B] drop-shadow-[2px_3px_0_rgba(8,22,10,0.92)]">
              Thank You
            </h1>
            <div className="my-2 h-px w-48 bg-gradient-to-r from-transparent via-[#F3C45B]/85 to-transparent" />
            <p className="font-display text-[clamp(14px,min(1.28vw,2.1vh),20px)] font-extrabold uppercase tracking-[0.18em] text-[#FCF8D0]">
              Questions &amp; Discussion Welcomed
            </p>
            <p className="mt-1 text-[clamp(12px,min(0.98vw,1.65vh),15.5px)] font-semibold text-[#FCF8D0]/80">
              We invite the panel and guests for our Q&amp;A session
            </p>
          </div>
        </div>

        {/* POETIC CLOSING SIGNATURE DIRECTLY BENEATH THE ARCH */}
        <p className="relative z-10 max-w-4xl text-center font-script text-[clamp(26px,min(2.6vw,4.4vh),44px)] font-bold leading-[1.18] tracking-wide text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(8,22,10,0.9)] text-balance">
          {poeticLine}
        </p>
      </motion.main>

      {/* QUIET BOTTOM FOOTER ACTIONS */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
        className="relative z-10 flex w-full shrink-0 items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={onReplayFilm}
          className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#FCF8D0]/35 bg-[#0D2910]/85 px-4 py-2 font-display text-[clamp(12px,0.9vw,14px)] font-extrabold tracking-wide text-[#FCF8D0] shadow-[0_6px_16px_rgba(4,14,6,0.4)] transition-all duration-150 hover:border-[#F3C45B] hover:bg-[#17421B] hover:text-[#F3C45B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
        >
          <RotateCcw
            className="h-4 w-4 text-[#F3C45B] transition-transform duration-150 group-hover:-rotate-45"
            aria-hidden="true"
          />
          <span>Replay Executive Summary</span>
        </button>

        <button
          type="button"
          onClick={onViewReferences}
          className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#F3C45B]/55 bg-[#0D2910]/85 px-5 py-2 font-display text-[clamp(12px,0.9vw,14px)] font-extrabold tracking-wide text-[#FCF8D0] shadow-[0_6px_16px_rgba(4,14,6,0.4)] transition-all duration-150 hover:border-[#F3C45B] hover:bg-[#17421B] hover:text-[#F3C45B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
        >
          <span>View References</span>
          <ArrowRight
            className="h-4 w-4 text-[#F3C45B] transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </motion.footer>
    </div>
  );
}
