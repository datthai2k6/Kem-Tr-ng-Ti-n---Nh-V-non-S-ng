import { motion } from 'motion/react';
import { SLIDE_6_SWOT_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide6SwotAnalysis() {
  const { actionTitle, quadrants, keyTakeaway } = SLIDE_6_SWOT_DATA;

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,1vh,14px)] px-[clamp(16px,1.5vw,28px)] py-[clamp(10px,1.1vh,18px)]">
      {/* HEADER ZONE: Original White Logo + Stacked 03 Label + Full-Width Action Title */}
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
            className="h-[clamp(44px,5vh,62px)] w-auto object-contain drop-shadow-xs"
          />
          <div className="hidden sm:block h-[clamp(34px,4vh,46px)] w-px bg-[#FCF8D0]/35" />
          <div className="hidden sm:flex flex-col text-[clamp(11.5px,0.8vw,14px)] font-extrabold leading-[1.15] tracking-wide text-white">
            <span className="text-[#FCF8D0] tabular-nums">03</span>
            <span>Brand</span>
            <span>Audit</span>
          </div>
        </div>

        <h1 className="flex-1 min-w-0 font-display text-[clamp(22px,2.15vw,38px)] font-black leading-[1.12] tracking-tight text-[#FCF8D0] kt-headline-shadow">
          {actionTitle}
        </h1>
      </motion.header>

      {/* CLASSIC 2×2 SWOT MATRIX (S & W Top, O & T Bottom) */}
      <section
        aria-label="SWOT Analysis Matrix"
        className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-[clamp(10px,1vw,18px)]"
      >
        {quadrants.map((quad, idx) => {
          const isFourItems = quad.items.length >= 4;
          return (
            <motion.article
              key={quad.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 + idx * 0.05, ease: EASE }}
              style={{ backgroundColor: quad.surfaceBg }}
              className="flex min-h-0 flex-col rounded-2xl border border-[#D9D2C4] px-[clamp(16px,1.5vw,26px)] py-[clamp(10px,1.25vh,20px)] kt-card-shadow"
            >
              {/* Quadrant Title Header with Subtle Bottom Divider Rule */}
              <div
                className="flex shrink-0 items-baseline justify-between gap-3 border-b-2 pb-[clamp(5px,0.75vh,10px)]"
                style={{ borderColor: quad.headerBorder }}
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className="font-condensed text-[clamp(22px,1.7vw,30px)] leading-none tracking-wide"
                    style={{ color: quad.accentColor }}
                  >
                    {quad.letter}
                  </span>
                  <h2 className="font-display text-[clamp(16px,1.25vw,22px)] font-black tracking-wide text-[#1F2419]">
                    {quad.label}
                  </h2>
                </div>

                <span className="text-[clamp(11.5px,0.85vw,14px)] font-bold text-[#5D6556] whitespace-nowrap">
                  {quad.axisTag}
                </span>
              </div>

              {/* Structured SWOT Items (Top-aligned cleanly right under divider) */}
              <ul
                className={`flex flex-1 min-h-0 flex-col justify-start pt-[clamp(8px,1.2vh,16px)] ${
                  isFourItems
                    ? 'gap-[clamp(6px,0.95vh,13px)]'
                    : 'gap-[clamp(10px,1.65vh,22px)]'
                }`}
              >
                {quad.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2.5 text-[clamp(13px,min(1.1vw,1.95vh),19px)] leading-[1.34] text-[#1F2419] tabular-nums"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.44em] h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: quad.accentColor }}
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
            </motion.article>
          );
        })}
      </section>

      {/* KEY TAKEAWAY SYNTHESIS BANNER (Matching Slide 1 Scale) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
        className="flex shrink-0 items-center gap-[clamp(14px,1.4vw,24px)] rounded-xl border-2 border-[#3C7424] bg-[#FCF8D0] px-[clamp(18px,1.8vw,32px)] py-[clamp(10px,1.35vh,20px)] kt-card-shadow"
      >
        <img
          src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
          alt="35 Tràng Tiền postmark stamp"
          referrerPolicy="no-referrer"
          className="h-[clamp(48px,5.4vh,66px)] w-[clamp(48px,5.4vh,66px)] shrink-0 object-contain opacity-90 -rotate-6"
        />
        <p className="text-[clamp(15.5px,1.34vw,23px)] font-bold leading-[1.3] text-[#1F2419]">
          <span className="mr-2.5 font-black uppercase tracking-wide text-[#3C7424]">
            Key Takeaway:
          </span>
          {keyTakeaway}
        </p>
      </motion.div>
    </div>
  );
}
