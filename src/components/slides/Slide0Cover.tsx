import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SLIDE_0_COVER_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface Slide0CoverProps {
  onStart: () => void;
}

export function Slide0Cover({ onStart }: Slide0CoverProps) {
  const { courseMeta, logoSrc, logoAlt, botanicalBgSrc, poeticLine } =
    SLIDE_0_COVER_DATA;
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-[clamp(24px,4vw,64px)] pt-[clamp(18px,2.8vh,36px)] pb-[clamp(20px,3.2vh,40px)]">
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/44 via-[#123819]/24 to-[#071A0A]/52" />
      </div>

      {/* QUIET TOP COURSE & PROJECT METADATA (UNBOXED WITH SEPARATORS) */}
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

      {/* CENTERPIECE: ENCLOSED DOUBLE-LINED HERITAGE GOLD ARCH SPOTLIGHTING ORIGINAL LOGO */}
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
        className="relative z-10 flex flex-1 min-h-0 w-full flex-col items-center justify-center gap-[clamp(14px,2.2vh,26px)]"
      >
        <div className="relative flex w-[clamp(380px,42vw,680px)] max-w-[92vw] flex-1 max-h-[58vh] min-h-[260px] items-center justify-center rounded-t-[999px] rounded-b-3xl border-2 border-[#F3C45B]/80 bg-gradient-to-b from-[#1D4E22]/90 via-[#123616]/94 to-[#0A200D]/96 px-[clamp(28px,3.6vw,56px)] pt-[clamp(36px,5.2vh,64px)] pb-[clamp(24px,3.2vh,44px)] shadow-[0_24px_54px_rgba(4,14,6,0.62)]">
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

          {/* Top Apex Diamond Emblem */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 20"
            className="pointer-events-none absolute left-1/2 top-[3.4%] h-[15px] w-[32px] -translate-x-1/2 fill-none stroke-[#F3C45B]"
          >
            <polygon
              points="20,2 26,10 20,18 14,10"
              strokeWidth="1.5"
              fill="rgba(243,196,91,0.22)"
            />
            <line x1="2" y1="10" x2="11" y2="10" strokeWidth="1.2" />
            <line x1="29" y1="10" x2="38" y2="10" strokeWidth="1.2" />
          </svg>

          {/* Untouched Original Metallic Gold Logo PNG */}
          {!logoError ? (
            <img
              src={logoSrc}
              alt={logoAlt}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="relative z-10 h-full max-h-[82%] w-full max-w-[88%] object-contain drop-shadow-[0_6px_18px_rgba(4,14,6,0.72)]"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="font-display text-2xl font-black uppercase tracking-wider text-[#F3C45B]">
                Kem Tràng Tiền · Nhã Vị Non Sông
              </span>
            </div>
          )}
        </div>

        {/* POETIC KEY MESSAGE DIRECTLY BENEATH THE ARCH (FANCY SCRIPT ONLY, NO PREFIX LABEL) */}
        <p className="relative z-10 max-w-4xl text-center font-script text-[clamp(28px,min(2.9vw,5vh),48px)] font-bold leading-[1.18] tracking-wide text-[#FCF8D0] drop-shadow-[2px_3px_0_rgba(8,22,10,0.9)] text-balance">
          {poeticLine}
        </p>
      </motion.main>

      {/* QUIET BOTTOM-RIGHT PRESENTATION CTA */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
        className="relative z-10 flex w-full shrink-0 items-center justify-end"
      >
        <button
          type="button"
          onClick={onStart}
          className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#F3C45B]/55 bg-[#0D2910]/85 px-5 py-2 font-display text-[clamp(12px,0.9vw,14px)] font-extrabold tracking-wide text-[#FCF8D0] shadow-[0_6px_16px_rgba(4,14,6,0.4)] transition-all duration-150 hover:border-[#F3C45B] hover:bg-[#17421B] hover:text-[#F3C45B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCF8D0]"
        >
          <span>Start Presentation</span>
          <ArrowRight
            className="h-4 w-4 text-[#F3C45B] transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </motion.footer>
    </div>
  );
}
