import { useState } from 'react';
import { motion } from 'motion/react';
import { SLIDE_5_POSITIONING_DATA, PositioningBrandPin } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide5PositioningMap() {
  const [hoveredBrand, setHoveredBrand] = useState<PositioningBrandPin | null>(null);
  const { actionTitle, axes, whitespace, footnote, brands, keyTakeaway } =
    SLIDE_5_POSITIONING_DATA;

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

      {/* MAIN STAGE: FULL-WIDTH 2×2 COMPETITIVE POSITIONING MAP */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
        aria-label="Competitive Positioning Map and Strategic Whitespace"
        className="flex flex-1 min-h-0 flex-col justify-between rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] px-[clamp(14px,1.4vw,24px)] py-[clamp(10px,1vh,16px)] kt-card-shadow"
      >
        {/* TOP VERTICAL AXIS LABEL: PREMIUM PRICE */}
        <div className="shrink-0 text-center">
          <p className="font-display text-[clamp(13px,1.02vw,17px)] font-black uppercase tracking-wider text-[#3C7424]">
            {axes.topTitle}
            <span className="ml-2 font-sans text-[clamp(12px,0.9vw,15px)] font-bold normal-case tracking-normal text-[#5D6556] tabular-nums">
              {axes.topSub}
            </span>
          </p>
        </div>

        {/* MIDDLE ROW: LEFT AXIS POLE + 2×2 CROSSHAIR MAP + RIGHT AXIS POLE */}
        <div className="my-1 flex flex-1 min-h-0 items-center gap-[clamp(10px,1vw,18px)]">
          {/* Left Horizontal Axis Label */}
          <div className="hidden md:flex w-[clamp(135px,11.5vw,185px)] shrink-0 items-center justify-end text-right">
            <p className="font-display text-[clamp(12.5px,0.98vw,16.5px)] font-black uppercase leading-snug tracking-wide text-[#3C7424]">
              {axes.leftLabel}
            </p>
          </div>

          {/* 2×2 Coordinate Canvas */}
          <div className="relative h-full flex-1 min-h-0 overflow-hidden rounded-xl border border-[#D9D2C4] bg-[#FAF7F2]">
            {/* Quadrant Subtle Backgrounds */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-1/2 w-1/2 bg-[#FCF8D0]/35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[#F3EFE6]/45"
            />

            {/* SVG Crosshair Axes + Strategic Upward Migration Arrow */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="kt-axis-arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="4.5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0.5 L5,3 L0,5.5 Z" fill="#5D6556" />
                </marker>
                <marker
                  id="kt-whitespace-arrow"
                  markerWidth="7"
                  markerHeight="7"
                  refX="5"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#3C7424" />
                </marker>
              </defs>

              {/* Vertical Price Axis (center x=50) */}
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="2.5"
                stroke="#5D6556"
                strokeWidth="1.8"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-axis-arrow)"
              />
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="97.5"
                stroke="#5D6556"
                strokeWidth="1.8"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-axis-arrow)"
              />

              {/* Horizontal Cultural Positioning Axis (center y=50) */}
              <line
                x1="50"
                y1="50"
                x2="2.2"
                y2="50"
                stroke="#5D6556"
                strokeWidth="1.8"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-axis-arrow)"
              />
              <line
                x1="50"
                y1="50"
                x2="97.8"
                y2="50"
                stroke="#5D6556"
                strokeWidth="1.8"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-axis-arrow)"
              />

              {/* Upward Strategic Shift Arrow from Kem Tràng Tiền (25, 64) -> Whitespace Box (25, 45) */}
              <line
                x1="25"
                y1="63"
                x2="25"
                y2="45.5"
                stroke="#3C7424"
                strokeWidth="3.2"
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-whitespace-arrow)"
              />
            </svg>

            {/* TOP-LEFT QUADRANT: STRATEGIC WHITE SPACE BOX */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
              className="absolute left-[4%] top-[6%] flex h-[38%] w-[42%] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#3C7424] bg-[#FCF8D0] px-4 py-2 text-center shadow-sm"
            >
              <span className="text-[clamp(11px,0.85vw,14px)] font-black uppercase tracking-widest text-[#3C7424]">
                {whitespace.kicker}
              </span>
              <h2 className="mt-1 font-display text-[clamp(17px,1.55vw,26px)] font-black leading-tight text-[#1F2419]">
                {whitespace.title}
              </h2>
              <p className="mt-1.5 text-[clamp(12.5px,1vw,16.5px)] font-bold text-[#3C4830] tabular-nums">
                {whitespace.target}
              </p>
            </motion.div>

            {/* PLOTTED BRAND LOGO PINS (All 7 Brands) */}
            {brands.map((brand, idx) => {
              const isOurBrand = Boolean(brand.isOurBrand);
              const isHovered = hoveredBrand?.key === brand.key;

              return (
                <motion.div
                  key={brand.key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + idx * 0.04,
                    ease: EASE,
                  }}
                  style={{
                    left: `${brand.xPercent}%`,
                    top: `${brand.yPercent}%`,
                  }}
                  onMouseEnter={() => setHoveredBrand(brand)}
                  onMouseLeave={() => setHoveredBrand(null)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center transition-transform duration-150 ${
                    isHovered ? 'z-30 scale-105' : isOurBrand ? 'z-20' : 'z-10'
                  }`}
                >
                  <div
                    className={`flex items-center justify-center overflow-hidden rounded-lg shadow-sm ${
                      isOurBrand
                        ? 'h-[clamp(48px,6.2vh,68px)] w-[clamp(124px,10.5vw,166px)] border-2 border-[#FCF8D0] px-3 py-1.5 shadow-md'
                        : 'h-[clamp(36px,4.6vh,52px)] w-[clamp(86px,7.2vw,116px)] border border-[#D9D2C4] px-2 py-1'
                    }`}
                    style={{ backgroundColor: brand.plateBg }}
                  >
                    <img
                      src={brand.logoSrc}
                      alt={brand.logoAlt}
                      referrerPolicy="no-referrer"
                      className={`max-h-[92%] max-w-[94%] object-contain ${brand.logoScaleClass ?? ''}`}
                    />
                  </div>

                  <div
                    className={`mt-1 rounded px-1.5 py-0.5 leading-tight tabular-nums ${
                      isOurBrand
                        ? 'bg-[#FCF8D0] border border-[#3C7424]/40'
                        : 'bg-[#FAF7F2]/90'
                    }`}
                  >
                    <span
                      className={`block text-[clamp(11.5px,0.9vw,15px)] font-extrabold whitespace-nowrap ${
                        isOurBrand ? 'text-[#B4432C]' : 'text-[#1F2419]'
                      }`}
                    >
                      {brand.key === 'vinamilk'
                        ? `Vinamilk* ${brand.priceLabel}`
                        : brand.priceLabel}
                    </span>
                    {brand.subNote && (
                      <span className="block text-[clamp(11px,0.82vw,13.5px)] font-bold text-[#B4432C] whitespace-nowrap">
                        {brand.subNote}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Optional Hover Tooltip at Bottom-Right (Quiet Footnote When Idle) */}
            <div className="pointer-events-none absolute bottom-2 right-3 z-30 max-w-[46%] text-right">
              {hoveredBrand ? (
                <div className="inline-block rounded-md border border-[#3C7424]/45 bg-[#FCF8D0] px-2.5 py-1 text-[clamp(11.5px,0.85vw,14px)] font-bold text-[#1F2419] shadow-xs">
                  <span className="font-black text-[#3C7424]">
                    {hoveredBrand.displayName}:
                  </span>{' '}
                  {hoveredBrand.roleDetail}
                </div>
              ) : (
                <span className="text-[clamp(11px,0.78vw,13px)] font-semibold text-[#5D6556]">
                  {footnote}
                </span>
              )}
            </div>
          </div>

          {/* Right Horizontal Axis Label */}
          <div className="hidden md:flex w-[clamp(135px,11.5vw,185px)] shrink-0 items-center justify-start text-left">
            <p className="font-display text-[clamp(12.5px,0.98vw,16.5px)] font-black uppercase leading-snug tracking-wide text-[#5D6556]">
              {axes.rightLabel}
            </p>
          </div>
        </div>

        {/* BOTTOM VERTICAL AXIS LABEL: MASS / VALUE PRICE */}
        <div className="shrink-0 text-center">
          <p className="font-display text-[clamp(13px,1.02vw,17px)] font-black uppercase tracking-wider text-[#5D6556]">
            {axes.bottomTitle}
            <span className="ml-2 font-sans text-[clamp(12px,0.9vw,15px)] font-bold normal-case tracking-normal text-[#5D6556] tabular-nums">
              {axes.bottomSub}
            </span>
          </p>
        </div>
      </motion.section>

      {/* KEY TAKEAWAY SYNTHESIS BANNER (Matching Slide 1 Scale) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
        className="flex shrink-0 items-center gap-[clamp(14px,1.4vw,24px)] rounded-xl border-2 border-[#3C7424] bg-[#FCF8D0] px-[clamp(18px,1.8vw,32px)] py-[clamp(10px,1.4vh,22px)] kt-card-shadow"
      >
        <img
          src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
          alt="35 Tràng Tiền postmark stamp"
          referrerPolicy="no-referrer"
          className="h-[clamp(48px,5.5vh,68px)] w-[clamp(48px,5.5vh,68px)] shrink-0 object-contain opacity-90 -rotate-6"
        />
        <p className="text-[clamp(15.5px,1.34vw,23px)] font-bold leading-[1.32] text-[#1F2419]">
          <span className="mr-2.5 font-black uppercase tracking-wide text-[#3C7424]">
            Key Takeaway:
          </span>
          {keyTakeaway}
        </p>
      </motion.div>
    </div>
  );
}
