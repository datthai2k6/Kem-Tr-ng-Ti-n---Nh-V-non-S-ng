import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLineId, SLIDE_2_DATA } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ZoomedImageState {
  src: string;
  alt: string;
  caption: string;
}

export function Slide2BrandOverview() {
  const [focusedLine, setFocusedLine] = useState<BrandLineId>('core');
  const [zoomedImage, setZoomedImage] = useState<ZoomedImageState | null>(null);

  useEffect(() => {
    if (!zoomedImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setZoomedImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedImage]);

  const { heritage, coreOfferingsMedia, bakeryItems, portfolioLines } =
    SLIDE_2_DATA;
  const coreLine = portfolioLines[0];
  const bakeryLine = portfolioLines[1];
  const beverageLine = portfolioLines[2];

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
            <span>Overview</span>
          </div>
        </div>

        <h1 className="flex-1 min-w-0 font-display text-[clamp(24px,2.25vw,40px)] font-black leading-[1.12] tracking-tight text-[#FCF8D0] kt-headline-shadow">
          {SLIDE_2_DATA.actionTitle}
        </h1>
      </motion.header>

      {/* BAND 1: 1. HERITAGE & 2020 BRAND REFRESH (Horizontal Story Flow) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
        aria-label="Heritage and 2020 Brand Refresh"
        className="flex flex-[46] min-h-0 flex-col justify-between rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(12px,1.2vw,20px)] kt-card-shadow"
      >
        <div className="flex items-baseline justify-between gap-3 shrink-0 pb-[clamp(6px,0.8vh,10px)]">
          <h2 className="font-display text-[clamp(16px,1.2vw,22px)] font-black text-[#1F2419]">
            1. Heritage &amp; 2020 Brand Refresh
          </h2>
          <span className="text-[clamp(11.5px,0.8vw,14px)] font-bold text-[#5D6556] whitespace-nowrap">
            {heritage.refreshSource} · {heritage.rootsSource}
          </span>
        </div>

        {/* 3-Stage Chronological Grid: Roots -> Refresh -> Image-Only Visual Identity */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[26fr_28fr_46fr] gap-[clamp(10px,1vw,18px)] items-stretch">
          {/* STAGE 1: 1.1 BRAND ROOTS (1958) */}
          <div className="relative flex flex-col justify-between rounded-xl bg-[#E4D8C0]/60 border border-[#D9D2C4] p-[clamp(12px,1.1vw,18px)] min-h-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                  1.1 Brand Roots
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-condensed text-[clamp(30px,2.5vw,44px)] leading-none text-[#1F2419] tabular-nums">
                    {heritage.rootsYear}
                  </span>
                  <span className="text-[clamp(12px,0.88vw,15px)] font-extrabold text-[#3C7424]">
                    {heritage.rootsLocation}
                  </span>
                </div>
              </div>
              <img
                src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
                alt="35 Tràng Tiền Hanoi postmark stamp"
                referrerPolicy="no-referrer"
                className="h-[clamp(44px,5vh,62px)] w-[clamp(44px,5vh,62px)] shrink-0 object-contain opacity-90 -rotate-6"
              />
            </div>

            <p className="text-[clamp(13.5px,1.02vw,17.5px)] font-semibold text-[#1F2419] leading-[1.38] my-1">
              {heritage.rootsCopy}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-[#B0A494]/50 text-[clamp(11px,0.76vw,13px)] font-bold text-[#5D6556]">
              <span>Heritage Flagship · Hanoi</span>
              <span>{heritage.rootsSource}</span>
            </div>

            {/* Subtle desktop connector arrow */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -right-[clamp(11px,0.95vw,16px)] top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-[#3C7424] text-[#FCF8D0] shadow-xs"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* STAGE 2: 1.2 2020 IDENTITY TRANSFORMATION */}
          <div className="relative flex flex-col justify-between rounded-xl bg-[#FCF8D0]/80 border border-[#3C7424]/45 p-[clamp(12px,1.1vw,18px)] min-h-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                  1.2 Identity Transformation
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-condensed text-[clamp(30px,2.5vw,44px)] leading-none text-[#3C7424] tabular-nums">
                    {heritage.refreshYear}
                  </span>
                  <span className="text-[clamp(12px,0.88vw,15px)] font-bold text-[#5D6556]">
                    {heritage.refreshSource}
                  </span>
                </div>
              </div>
              <img
                src="/assets/aistudio/logo-green_2cd60355.png"
                alt="Kem Tràng Tiền heritage arch emblem"
                referrerPolicy="no-referrer"
                className="h-[clamp(38px,4.4vh,54px)] w-auto shrink-0 object-contain"
              />
            </div>

            {/* Slogan Highlight */}
            <div className="rounded-lg bg-white/85 border border-[#D9D2C4] px-3 py-2">
              <p className="font-script text-[clamp(20px,1.65vw,28px)] font-bold leading-tight text-[#3C7424]">
                “{heritage.slogan}”
              </p>
              <p className="text-[clamp(11.5px,0.8vw,13.5px)] font-bold text-[#5D6556] mt-0.5">
                ({heritage.sloganTranslation}) · Nostalgia meets modern appeal
              </p>
            </div>

            <p className="text-[clamp(12.5px,0.92vw,16px)] font-semibold text-[#1F2419] leading-[1.32]">
              {heritage.refreshSummary}
            </p>

            {/* Subtle desktop connector arrow */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -right-[clamp(11px,0.95vw,16px)] top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-[#3C7424] text-[#FCF8D0] shadow-xs"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* STAGE 3: NEW VISUAL IDENTITY (IMAGE ONLY, NO TEXT OR DESCRIPTION) */}
          <div className="group relative flex h-full min-h-0 w-full flex-col justify-center overflow-hidden rounded-xl bg-white border border-[#D9D2C4] p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() =>
                setZoomedImage({
                  src: heritage.packagingImageSrc,
                  alt: heritage.packagingImageAlt,
                  caption:
                    '2020 Visual Identity Refresh · Official Kraft-inspired packaging lineup with heritage arch emblem and storefront motif',
                })
              }
              aria-label="Inspect 2020 New Visual Identity"
              className="relative h-full w-full overflow-hidden rounded-lg bg-[#E4D8C0]/25 focus-visible:outline-2 focus-visible:outline-[#3C7424]"
            >
              <img
                src={heritage.packagingImageSrc}
                alt={heritage.packagingImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.025]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#1F2419]/85 px-2.5 py-1 text-[11px] font-bold text-[#FCF8D0] opacity-85 shadow-sm transition-all group-hover:opacity-100 group-hover:bg-[#3C7424]">
                <Maximize2 className="h-3 w-3" />
                <span>Inspect Visual Identity</span>
              </span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* BAND 2: 2. BRAND ARCHITECTURE (BRANDED HOUSE) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
        aria-label="Brand Architecture Branded House"
        className="flex flex-[54] min-h-0 flex-col justify-between rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(12px,1.2vw,20px)] kt-card-shadow"
      >
        <div className="flex items-baseline justify-between gap-3 shrink-0 pb-[clamp(6px,0.8vh,10px)]">
          <h2 className="font-display text-[clamp(16px,1.2vw,22px)] font-black text-[#1F2419]">
            2. Brand Architecture (Branded House)
          </h2>
          <span className="text-[clamp(11.5px,0.8vw,14px)] font-bold text-[#5D6556] whitespace-nowrap">
            Core Revenue Engine vs. Secondary &amp; Discontinued Extensions
          </span>
        </div>

        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[48fr_32fr_20fr] gap-[clamp(10px,1vw,18px)] items-stretch">
          {/* PILLAR 1: KEM TRÀNG TIỀN (CORE) — DISPLAY ALL PRODUCT LINES WITH IMAGES */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFocusedLine('core')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFocusedLine('core');
              }
            }}
            className={`flex flex-col justify-between rounded-xl border p-[clamp(12px,1.15vw,18px)] text-left transition-colors duration-150 cursor-pointer min-h-0 ${
              focusedLine === 'core'
                ? 'bg-[#FCF8D0]/85 border-[#3C7424] shadow-xs'
                : 'bg-white border-[#D9D2C4] hover:border-[#3C7424]/60'
            }`}
          >
            {/* Header: Title + Status Badge only (No "sticks, cones, mochi..." subtitle) */}
            <div className="flex items-center justify-between gap-2 border-b border-[#D9D2C4]/80 pb-2">
              <h3 className="font-display text-[clamp(16px,1.2vw,22px)] font-black text-[#1F2419] leading-tight">
                {coreLine.name}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0 text-[clamp(11.5px,0.82vw,14px)] font-extrabold text-[#3C7424] whitespace-nowrap">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{coreLine.statusLabel}</span>
              </div>
            </div>

            {/* Core Product Lines Gallery: Sticks, Cones, Mochi, Cups (85g), Tub (450g) — No inner card block, larger images + captions */}
            <div className="grid flex-1 min-h-0 grid-cols-5 gap-[clamp(4px,0.5vw,8px)] items-stretch mt-2">
              {coreOfferingsMedia.map((item) => (
                <div
                  key={item.label}
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomedImage({
                      src: item.src,
                      alt: item.alt,
                      caption: `${item.label} (${item.subLabel}) · Kem Tràng Tiền Core Portfolio`,
                    });
                  }}
                  title={`Click to inspect ${item.label}`}
                  className="group flex flex-col items-center justify-between px-0.5 pt-1 pb-0.5 cursor-pointer min-h-0"
                >
                  <div className="relative flex flex-1 min-h-0 w-full items-center justify-center overflow-visible">
                    {'secondarySrc' in item && item.secondarySrc ? (
                      <div className="relative flex h-full w-full items-center justify-center overflow-visible">
                        <img
                          src={item.secondarySrc}
                          alt={`${item.alt} - Vani`}
                          referrerPolicy="no-referrer"
                          className="absolute -right-[4%] top-[2%] h-[72%] w-[84%] object-contain kt-sticker-cutout transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        <img
                          src={item.src}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          className="relative z-10 mr-[10%] mt-[18%] h-[76%] w-[86%] object-contain kt-sticker-cutout transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-contain transition-transform duration-200 ${
                          item.isCutout
                            ? 'kt-sticker-cutout scale-[1.2] group-hover:scale-[1.26]'
                            : 'mix-blend-multiply scale-[1.26] group-hover:scale-[1.32]'
                        }`}
                      />
                    )}
                  </div>
                  <div className="mt-1.5 shrink-0 flex flex-col items-center text-center w-full">
                    <span className="text-[clamp(11.5px,0.84vw,14px)] font-extrabold text-[#1F2419] leading-tight">
                      {item.label}
                    </span>
                    <span className="text-[clamp(10.5px,0.74vw,12.5px)] font-bold text-[#5D6556] leading-tight mt-0.5">
                      {item.subLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PILLAR 2: BÁNH & BÁNH MÌ TRÀNG TIỀN — 2 IMAGES WITH CAPTION ONLY */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFocusedLine('bakery')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFocusedLine('bakery');
              }
            }}
            className={`flex flex-col justify-between rounded-xl border p-[clamp(12px,1.15vw,18px)] text-left transition-colors duration-150 cursor-pointer min-h-0 ${
              focusedLine === 'bakery'
                ? 'bg-[#FCF8D0]/85 border-[#3C7424] shadow-xs'
                : 'bg-white border-[#D9D2C4] hover:border-[#3C7424]/60'
            }`}
          >
            {/* Header: Title + Status Badge only (No description) */}
            <div className="flex items-center justify-between gap-2 border-b border-[#D9D2C4]/80 pb-2">
              <h3 className="font-display text-[clamp(15px,1.1vw,20px)] font-black text-[#1F2419] leading-tight">
                {bakeryLine.name}
              </h3>
              <div className="flex items-center gap-1.5 shrink-0 text-[clamp(11.5px,0.8vw,13.5px)] font-extrabold text-[#6D7D25] whitespace-nowrap">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{bakeryLine.statusLabel}</span>
              </div>
            </div>

            {/* 2 Photos with Captions: Bánh Mì Tràng Tiền & Bánh Tràng Tiền — No inner card block */}
            <div className="grid flex-1 min-h-0 grid-cols-2 gap-[clamp(8px,0.85vw,14px)] items-stretch mt-2.5">
              {bakeryItems.map((item) => (
                <div
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomedImage({
                      src: item.src,
                      alt: item.alt,
                      caption: `${item.caption} · Secondary Extension Line`,
                    });
                  }}
                  title={`Click to inspect ${item.caption}`}
                  className="group flex flex-col items-center justify-between cursor-pointer min-h-0"
                >
                  <div className="flex-1 min-h-0 w-full overflow-hidden rounded-xl border border-[#D9D2C4]/75 bg-[#FAF7F2] shadow-xs transition-colors group-hover:border-[#3C7424]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-105 ${
                        item.id === 'banh-mi' ? 'object-[50%_55%]' : 'object-center'
                      }`}
                    />
                  </div>
                  <span className="mt-2 shrink-0 text-[clamp(11.5px,0.84vw,14px)] font-extrabold text-[#1F2419] text-center leading-tight px-0.5">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PILLAR 3: CHÈ & TRÀNG TIỀN COFFEE (DISCONTINUED EXTENSION) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFocusedLine('beverage')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFocusedLine('beverage');
              }
            }}
            className={`flex flex-col justify-between rounded-xl border p-[clamp(12px,1.15vw,18px)] text-left transition-colors duration-150 cursor-pointer min-h-0 ${
              focusedLine === 'beverage'
                ? 'bg-[#E4D8C0]/90 border-[#5D6556] shadow-xs'
                : 'bg-[#EBE6DC]/80 border-[#D9D2C4] hover:border-[#5D6556]'
            }`}
          >
            <div>
              <div className="flex items-center gap-1.5 text-[clamp(11.5px,0.82vw,14px)] font-extrabold uppercase tracking-wide text-[#5D6556]">
                <Ban className="h-3.5 w-3.5 shrink-0" />
                <span>{beverageLine.statusLabel}</span>
              </div>
              <h3 className="mt-1.5 font-display text-[clamp(15px,1.08vw,19.5px)] font-black text-[#1F2419] leading-tight">
                {beverageLine.name}
              </h3>
              <p className="mt-2 text-[clamp(12.5px,0.88vw,15.5px)] font-semibold text-[#3C4830] leading-snug">
                {beverageLine.offerings}
              </p>
            </div>

            <div className="rounded-lg bg-[#F7F3EE]/85 border border-[#D9D2C4] px-3 py-2 my-2">
              <p className="text-[clamp(11px,0.76vw,13px)] font-extrabold uppercase tracking-wide text-[#5D6556]">
                Current Availability
              </p>
              <p className="mt-0.5 text-[clamp(12.5px,0.88vw,15px)] font-bold text-[#1F2419]">
                {beverageLine.detailNote}
              </p>
            </div>

            <p className="text-[clamp(11px,0.76vw,13px)] font-semibold text-[#5D6556] leading-tight">
              Illustrates challenge of stretching core ice cream equity into standalone F&amp;B lines.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Lightbox Modal to Inspect Any Visual Full-Size */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomedImage.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2419]/80 p-6 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl border-2 border-[#FCF8D0] bg-[#F7F3EE] p-4 kt-card-shadow"
            >
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label="Close image preview"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F2419]/85 text-[#FCF8D0] hover:bg-[#3C7424]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex max-h-[76vh] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                <img
                  src={zoomedImage.src}
                  alt={zoomedImage.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-full rounded-lg object-contain"
                />
              </div>
              <p className="mt-3 px-2 text-center text-sm font-bold text-[#1F2419]">
                {zoomedImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
