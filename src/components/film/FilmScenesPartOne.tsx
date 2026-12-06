import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  FILM_ASSETS,
  SCENE2_EDITORIAL_REVIEWS,
} from '../../data/executiveFilmData';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface FilmSceneComponentProps {
  sceneElapsedSec: number;
  controlsHidden: boolean;
}

function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/* ============================================================================
 * CANVAS LINE CHART FOR SCENE 02 (Zero SVG Elements)
 * Starts with initial trajectory immediately visible from frame 1 (t = 0)
 * ============================================================================ */
function ShareErosionCanvas({ reveal }: { reveal: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 340;
    const height = 164;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const points = [
      { x: 28, y: 34, label: '2020', val: '4.3%' },
      { x: 99, y: 50, label: '2021', val: '4.2%' },
      { x: 170, y: 66, label: '2022', val: '4.1%' },
      { x: 241, y: 82, label: '2023', val: '4.0%' },
      { x: 312, y: 126, label: '2025', val: '3.6%' },
    ];

    // Baseline hairline
    ctx.beginPath();
    ctx.moveTo(16, 142);
    ctx.lineTo(324, 142);
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.38)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Subtle vertical tick hairlines
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(197, 155, 39, 0.2)';
    points.forEach((pt) => {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y + 4);
      ctx.lineTo(pt.x, 142);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const eased = easeOutCubic(reveal);
    const totalSegments = points.length - 1;
    const progressInSegs = eased * totalSegments;

    if (eased > 0.01) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < totalSegments; i += 1) {
        const segProg = Math.min(1, Math.max(0, progressInSegs - i));
        if (segProg <= 0) break;
        const p0 = points[i];
        const p1 = points[i + 1];
        const nx = p0.x + (p1.x - p0.x) * segProg;
        const ny = p0.y + (p1.y - p0.y) * segProg;
        ctx.lineTo(nx, ny);
      }
      ctx.strokeStyle = '#B83A2D';
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    points.forEach((pt, idx) => {
      const nodeAppear =
        idx === 0 ? 1 : Math.min(1, Math.max(0, (progressInSegs - (idx - 1)) * 1.4));
      if (nodeAppear > 0.05) {
        ctx.save();
        ctx.globalAlpha = nodeAppear;
        const radius = pt.label === '2025' ? 6 : 4.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = pt.label === '2025' ? '#B83A2D' : '#FAF8F2';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#B83A2D';
        ctx.stroke();

        ctx.fillStyle = pt.label === '2025' ? '#B83A2D' : '#1F2419';
        ctx.font = '700 12.5px Montserrat, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pt.val, pt.x, pt.y - 11);
        ctx.restore();
      }

      ctx.fillStyle = pt.label === '2025' ? '#B83A2D' : '#5D6556';
      ctx.font = '700 12px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pt.label, pt.x, 158);
    });

    ctx.restore();
  }, [reveal]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Market share decline from 4.3% in 2020 to 3.6% in 2025"
      className="my-1 h-[156px] w-full object-contain"
    />
  );
}

/* ============================================================================
 * SCENE 01: DEEP BOTANICAL EMERALD (#1B4332)
 * Unclipped Heritage Arch + Original White 1958 Logo + Brand Heritage Positioning + Larger Text
 * ============================================================================ */
export function FilmScene1HeritageMarket({
  sceneElapsedSec,
}: FilmSceneComponentProps) {
  const {
    whiteLogoSrc,
    botanicalBg,
    heritage2020Lineup,
    classicStickSrc,
    classicSmallTubSrc,
  } = FILM_ASSETS;

  const barProgress = easeOutCubic((sceneElapsedSec - 0.3) / 2.6);
  const countProgress = easeOutCubic((sceneElapsedSec - 0.4) / 3.0);

  const bar2025H = Math.max(8, Math.round(96 * barProgress));
  const bar2034H = Math.max(8, Math.round(152 * barProgress));

  const val2025 = (276.0 * countProgress).toFixed(1);
  const val2034 = (423.4 * countProgress).toFixed(1);
  const cagrVal = (7.39 * countProgress).toFixed(2);
  const impulseVal = Math.round(80 * countProgress);
  const sensoryVal = Math.round(87 * countProgress);
  const sugarVal = Math.round(47 * countProgress);

  return (
    <section
      aria-label="Scene 1: Slowing Growth Turns Market Competitive"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1B4332] px-[clamp(24px,4vw,64px)] py-[clamp(16px,2.5vh,34px)] text-[#FAF8F2]"
    >
      {/* Botanical Backdrop with Continuous Motion */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1.07, opacity: 0.72 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 11.5, ease: EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={botanicalBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A220E]/78 via-[#1B4332]/70 to-[#071A0A]/88" />
      </motion.div>

      <div className="relative z-10 grid h-full max-h-[780px] w-full max-w-[1400px] grid-cols-12 items-center gap-[clamp(22px,3vw,48px)]">
        {/* LEFT FOCAL ANCHOR: Unclipped Wide-Shoulder Heritage Arch + Original White 1958 Crest */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative col-span-5 flex h-full max-h-[600px] flex-col items-center justify-center"
        >
          <div className="kt-gold-sheen relative flex h-[80%] w-full max-w-[465px] flex-col items-center justify-center gap-5 overflow-hidden rounded-t-[200px] rounded-b-3xl border-2 border-[#C59B27]/85 bg-gradient-to-b from-[#1E4F28]/92 via-[#14371C]/96 to-[#0B2210]/98 px-10 pt-14 pb-8 shadow-[0_24px_60px_rgba(4,14,6,0.65)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[8px] rounded-t-[192px] rounded-b-[18px] border border-[#FCF8D0]/30"
            />

            {/* Original White Kem Tràng Tiền 1958 Crest Logo (No Clipped Text Above It) */}
            <motion.img
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              src={whiteLogoSrc}
              alt="Kem Tràng Tiền Since 1958 Original Logo"
              referrerPolicy="no-referrer"
              className="relative z-10 max-h-[54%] w-full max-w-[82%] object-contain drop-shadow-[0_8px_22px_rgba(0,0,0,0.65)]"
            />

            {/* Authentic Master-Brand 1958 Identity (Nhã Vị Non Sông tagline reserved for Scenes 03 & 06) */}
            <div className="relative z-10 border-t border-[#C59B27]/45 pt-4 text-center">
              <p className="font-display text-[clamp(17px,1.4vw,22px)] font-extrabold tracking-wide text-[#FCF8D0]">
                Hanoi Original Ice Cream
              </p>
              <p className="mt-1 text-[clamp(14px,1.05vw,16px)] font-semibold text-[#F3C45B]">
                Nearly 70 Years of Authentic Craft
              </p>
            </div>
          </div>

          {/* Archival 2020 Packaging & Iconic Products Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
            className="mt-3.5 flex w-full max-w-[465px] items-center justify-between gap-3 border-t border-[#C59B27]/45 pt-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={heritage2020Lineup}
                alt="2020 Heritage Packaging Refresh"
                referrerPolicy="no-referrer"
                className="h-14 w-24 shrink-0 rounded-md border border-[#C59B27]/50 object-cover"
              />
              <div>
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#F3C45B]">
                  Closing Synthesis
                </p>
                <p className="text-[14.5px] font-semibold text-[#FAF8F2]/92">
                  Reclaiming Category Leadership
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <img
                src={classicStickSrc}
                alt="Kem que Tràng Tiền"
                referrerPolicy="no-referrer"
                className="h-13 w-13 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
              />
              <img
                src={classicSmallTubSrc}
                alt="Kem hộp Cốm Tràng Tiền"
                referrerPolicy="no-referrer"
                className="h-13 w-13 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT EDITORIAL NARRATIVE: Larger Body Text & Animated Growth Trajectory */}
        <div className="col-span-7 flex flex-col justify-center gap-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
            className="pr-[180px]"
          >
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.18em] text-[#F3C45B]">
              01 &nbsp;·&nbsp; Market Reality &amp; Closing Synthesis
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(28px,2.95vw,46px)] font-extrabold leading-[1.12] tracking-tight text-[#FAF8F2] text-balance">
              Slowing Market Growth Turns Every Freezer Shelf Competitive
            </h2>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
            style={{ transformOrigin: 'left' }}
            className="h-px w-full bg-[#C59B27]/55"
          />

          {/* Market Trajectory Bar Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="grid grid-cols-12 items-end gap-5 rounded-2xl border border-[#C59B27]/45 bg-[#0F2A16]/82 p-5"
          >
            <div className="col-span-5 flex h-[204px] items-end justify-around gap-4 border-r border-[#C59B27]/30 pr-4">
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-display text-[20px] font-black tabular-nums text-[#FCF8D0]">
                  ${val2025}M
                </span>
                <div
                  style={{ height: `${bar2025H}px` }}
                  className="w-16 rounded-t-md border border-[#F3C45B]/55 bg-[#5E9C4F]/90"
                />
                <span className="text-[13.5px] font-bold tracking-wider text-[#FAF8F2]/90">
                  2025
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-display text-[22px] font-black tabular-nums text-[#F3C45B]">
                  ${val2034}M
                </span>
                <div
                  style={{ height: `${bar2034H}px` }}
                  className="kt-gold-sheen relative w-16 overflow-hidden rounded-t-md border border-[#F3C45B] bg-gradient-to-t from-[#3C7424] to-[#C59B27]/90"
                />
                <span className="text-[13.5px] font-bold tracking-wider text-[#F3C45B]">
                  2034F
                </span>
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-center gap-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#C59B27]/25 pb-2.5">
                <div>
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#F3C45B]">
                    Growth Deceleration (Ken Research)
                  </p>
                  <p className="mt-0.5 font-display text-[28px] font-black tabular-nums text-[#FAF8F2]">
                    +{cagrVal}% CAGR
                  </p>
                </div>
                <div className="rounded-lg border border-[#B83A2D]/60 bg-[#B83A2D]/22 px-3 py-2 text-right">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FCF8D0]/85">
                    2020–25 Boom
                  </p>
                  <p className="font-display text-[14.5px] font-black text-[#F3C45B]">
                    11.15% → 7.39%
                  </p>
                </div>
              </div>
              <p className="text-[clamp(14.5px,1.12vw,16.5px)] font-medium leading-relaxed text-[#FAF8F2]/90">
                Slower category expansion means brands can no longer rely on passive tailwinds—winning share requires{' '}
                <strong className="text-[#F3C45B]">localized craft &amp; Modern Trade scale</strong>.
              </p>
            </div>
          </motion.div>

          {/* Quantitative Consumer Demand Anchors */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
            className="grid grid-cols-3 gap-5"
          >
            {[
              {
                stat: `~${impulseVal}%`,
                label: 'Impulse Core Engine',
                sub: 'Sticks, cones & single cups',
              },
              {
                stat: `${sensoryVal}%`,
                label: 'Seek Sensory Richness',
                sub: 'Multi-layered natural textures',
              },
              {
                stat: `${sugarVal}%`,
                label: 'Lower-Sugar Demand',
                sub: 'Natural, lighter sweetness',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="border-t border-[#C59B27]/45 pt-3"
              >
                <p className="font-display text-[32px] font-black tabular-nums text-[#F3C45B]">
                  {item.stat}
                </p>
                <p className="font-display text-[15px] font-bold text-[#FAF8F2]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-[#FAF8F2]/80">
                  {item.sub}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SCENE 02: WARM ARCHIVAL IVORY (#FAF8F2) + VERMILION RED (#B83A2D)
 * Immediate Canvas Trajectory Reveal + Larger Readable Body Text
 * ============================================================================ */
export function FilmScene2BrandAudit({
  sceneElapsedSec,
}: FilmSceneComponentProps) {
  const { auditData, greenLogoSrc, sadMascotSrc, ivoryBgPattern } = FILM_ASSETS;
  // Immediate initial stroke visible on frame 1 (t = 0) so chart never opens blank
  const lineReveal = Math.min(1, Math.max(0.18, sceneElapsedSec / 2.4));

  return (
    <section
      aria-label="Scene 2: Brand Audit and Erosion"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#FAF8F2] px-[clamp(22px,3.6vw,60px)] py-[clamp(16px,2.4vh,32px)] text-[#1F2419]"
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

      <div className="relative z-10 flex h-full max-h-[780px] w-full max-w-[1400px] flex-col justify-between gap-4">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#C59B27]/45 pb-3 pr-[195px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex items-center gap-4"
          >
            <img
              src={greenLogoSrc}
              alt="Kem Tràng Tiền Since 1958 Original Logo"
              referrerPolicy="no-referrer"
              className="h-[clamp(50px,6.2vh,70px)] w-auto shrink-0 object-contain"
            />
            <div className="h-12 w-px bg-[#C59B27]/40" />
            <div>
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.18em] text-[#B83A2D]">
                02 &nbsp;·&nbsp; Brand Audit &amp; Structural Erosion
              </p>
              <h2 className="mt-0.5 font-display text-[clamp(26px,2.7vw,42px)] font-extrabold leading-[1.12] tracking-tight text-[#1B4332] text-balance">
                Why Iconic Nostalgia Needed a Modern Pivot
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
            className="hidden items-center gap-2.5 lg:flex"
          >
            <div className="text-right">
              <p className="font-display text-[12px] font-bold uppercase tracking-wider text-[#B83A2D]">
                Consumer Friction
              </p>
              <p className="text-[14px] font-semibold text-[#5D6556]">
                Overly sweet, icy &amp; rare stores
              </p>
            </div>
            <img
              src={sadMascotSrc}
              alt="Kem Tràng Tiền heritage mascot audit mood"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(31,36,25,0.16)]"
            />
          </motion.div>
        </div>

        {/* 3 Diagnostic Pillars with Enlarged Body Copy */}
        <div className="grid flex-1 min-h-0 grid-cols-3 gap-5">
          {/* Pillar 1: Market Share Erosion */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="flex flex-col justify-between rounded-2xl border border-[#C59B27]/45 bg-[#FFFDF8] p-5 shadow-[0_12px_32px_rgba(27,67,50,0.06)]"
          >
            <div>
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#B83A2D]">
                Share Erosion (Euromonitor, 2024)
              </p>
              <div className="mt-1.5 flex items-baseline gap-3">
                <span className="font-display text-[36px] font-black tabular-nums text-[#1B4332]">
                  4.3%
                </span>
                <span className="font-display text-[22px] font-bold text-[#B83A2D]">
                  →
                </span>
                <span className="font-display text-[38px] font-black tabular-nums text-[#B83A2D]">
                  3.6%
                </span>
              </div>
              <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#5D6556]">
                Steady 5-year slide while agile rivals win daily impulse cravings.
              </p>
            </div>

            <ShareErosionCanvas reveal={lineReveal} />

            <p className="border-t border-[#C59B27]/30 pt-3 text-[14.5px] font-semibold leading-snug text-[#1B4332]">
              Confined to tourist souvenir status rather than repeat weekly habit.
            </p>
          </motion.article>

          {/* Pillar 2: Full-Bleed 35 Tràng Tiền Closure + Editorial Star-Rating Quote Cards */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-[#C59B27]/45 bg-[#FFFDF8] p-5 shadow-[0_12px_32px_rgba(27,67,50,0.06)]"
          >
            <div>
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#B83A2D]">
                Flagship Disruption
              </p>
              <h3 className="mt-1 font-display text-[20px] font-extrabold text-[#1B4332]">
                35 Tràng Tiền Closure &amp; Friction
              </h3>
            </div>

            <div className="relative flex-1 min-h-[120px] w-full overflow-hidden rounded-xl border border-[#C59B27]/40">
              <img
                src={auditData.retailDisruption.flagshipImageSrc}
                alt={auditData.retailDisruption.flagshipImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SCENE2_EDITORIAL_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-col justify-between rounded-xl border border-[#B83A2D]/35 bg-[#FAF8F2] p-3"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12.5px] font-black tracking-tight text-[#B83A2D]">
                      {'★'.repeat(rev.rating)}
                      <span className="text-[#D9D2C4]">
                        {'★'.repeat(5 - rev.rating)}
                      </span>
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5D6556]">
                      {rev.rating}★ Review
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-[#1F2419]">
                    {rev.quote}
                  </p>
                  <p className="mt-2 text-[11.5px] font-extrabold text-[#B83A2D]">
                    {rev.badge}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Pillar 3: Modern Trade Blind Spot */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
            className="flex flex-col justify-between rounded-2xl border border-[#C59B27]/45 bg-[#FFFDF8] p-5 shadow-[0_12px_32px_rgba(27,67,50,0.06)]"
          >
            <div>
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#B83A2D]">
                Channel Gap
              </p>
              <h3 className="mt-1 font-display text-[20px] font-extrabold text-[#1B4332]">
                {auditData.retailDisruption.channelTitle}
              </h3>
              <p className="mt-2 text-[15px] font-medium leading-relaxed text-[#5D6556]">
                {auditData.retailDisruption.channelCopy}
              </p>
            </div>

            <div className="my-2 grid grid-cols-2 gap-3">
              {auditData.retailDisruption.missingChains.map((chain) => (
                <div
                  key={chain.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#C59B27]/35 bg-[#FAF8F2] p-3"
                >
                  <img
                    src={chain.src}
                    alt={chain.alt}
                    referrerPolicy="no-referrer"
                    className="h-9 w-full object-contain opacity-85 grayscale-[25%]"
                  />
                  <span className="mt-1.5 text-[12px] font-bold text-[#B83A2D]">
                    Absent ({chain.name})
                  </span>
                </div>
              ))}
            </div>

            <p className="border-t border-[#C59B27]/30 pt-3 text-[14.5px] font-semibold leading-snug text-[#1B4332]">
              Non-core F&amp;B lines (Chè &amp; Coffee) discontinued; core ice cream must win Modern Trade.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SCENE 03: DEEP BOTANICAL EMERALD (#1B4332) + ANTIQUE GOLD
 * GIANT Card-Filling Hero Flavor Scoops + Dark Translucent Text Scrim + Zero Overlap
 * ============================================================================ */
export function FilmScene3ProductInnovation(_props: FilmSceneComponentProps) {
  const { productData, packagingData, teaPairingsSrc, botanicalBg } =
    FILM_ASSETS;

  const formatMeta: Record<
    string,
    { title: string; price: string; channel: string }
  > = {
    cups: {
      title: 'Heritage Cups',
      price: '25k–35k VND',
      channel: 'On-Premise & 95g Mini Tub (22k)',
    },
    sticks: {
      title: 'Single Sticks',
      price: '20k VND',
      channel: 'WinMart / WinMart+ & Stores',
    },
    'family-box': {
      title: '450g Family Tubs',
      price: '60k VND',
      channel: 'Household Take-Home & Gifting',
    },
  };

  return (
    <section
      aria-label="Scene 3: Product Innovation Nhã Vị Non Sông"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1B4332] px-[clamp(22px,3.6vw,60px)] py-[clamp(16px,2.4vh,30px)] text-[#FAF8F2]"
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

      <div className="relative z-10 flex h-full max-h-[780px] w-full max-w-[1400px] flex-col justify-between gap-4">
        {/* Top Editorial Title Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C59B27]/50 pb-3 pr-[195px]"
        >
          <div>
            <p className="font-display text-[13px] font-bold uppercase tracking-[0.18em] text-[#F3C45B]">
              03 &nbsp;·&nbsp; Product Concept &amp; Multi-Format Portfolio
            </p>
            <h2 className="mt-0.5 font-display text-[clamp(26px,2.75vw,42px)] font-extrabold leading-[1.12] tracking-tight text-[#FAF8F2] text-balance">
              Nhã Vị Non Sông &nbsp;·&nbsp;{' '}
              <span className="font-script text-[1.14em] font-bold text-[#F3C45B]">
                4 Regional Signatures
              </span>
            </h2>
          </div>

          <div className="text-right">
            <p className="font-display text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F3C45B]">
              Accessible Premium-Mass Ladder
            </p>
            <p className="font-display text-[22px] font-black tabular-nums text-[#FCF8D0]">
              20,000 – 60,000 VND
            </p>
          </div>
        </motion.div>

        {/* Main 12-Col Grid: Left 4 Giant Card-Filling Scoops · Right Craft + 3 Large Packaging Cards */}
        <div className="grid flex-1 min-h-0 grid-cols-12 gap-5">
          {/* LEFT: 4 Giant Card-Filling Regional Flavor Scoops with Dark Bottom Text Scrim */}
          <div className="col-span-7 grid min-h-0 grid-cols-2 grid-rows-2 gap-4">
            {productData.flavors.map((flavor, idx) => (
              <motion.article
                key={flavor.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.14 + idx * 0.16,
                  ease: EASE,
                }}
                className="relative flex min-h-0 flex-col justify-end overflow-hidden rounded-2xl border-2 border-[#C59B27]/85 bg-[#E7E4DD] shadow-[0_16px_38px_rgba(4,14,6,0.5)]"
              >
                {/* Giant Zoomed Scoop Filling Entire Card */}
                <motion.img
                  animate={{ scale: [1.34, 1.4, 1.34] }}
                  transition={{
                    duration: 8.5 + idx * 0.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  src={flavor.scoopSrc}
                  alt={flavor.scoopAlt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-[42%_45%]"
                />

                {/* Soft Ambient Top Edge Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#FCF8D0]/30"
                />

                {/* Dark Translucent Frosted Scrim Anchoring Large Bold Flavor Copy */}
                <div className="relative z-10 bg-gradient-to-t from-[#06180A]/96 via-[#0A230F]/86 to-transparent px-4 pt-10 pb-3.5">
                  <span
                    style={{ backgroundColor: flavor.bannerBg }}
                    className="inline-block rounded px-2.5 py-0.5 font-condensed text-[13.5px] tracking-wider text-[#FCF8D0] shadow-xs"
                  >
                    {flavor.shortTitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-[clamp(18px,1.45vw,22px)] font-black leading-tight text-[#FAF8F2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                    {flavor.name}
                  </h3>
                  <p className="mt-0.5 text-[14px] font-semibold text-[#F3C45B]">
                    {flavor.region}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* RIGHT: Craft Formulation Upgrade + 3 Real Image Packaging Cards */}
          <div className="col-span-5 flex min-h-0 flex-col justify-between gap-3">
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
              className="flex shrink-0 items-center gap-4 rounded-2xl border border-[#C59B27]/60 bg-[#0F2A16]/92 p-4"
            >
              <img
                src={teaPairingsSrc}
                alt="Fresh heritage ice cream and tea pairing served on-premise"
                referrerPolicy="no-referrer"
                className="h-22 w-28 shrink-0 rounded-xl border border-[#C59B27]/45 object-cover"
              />
              <div>
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-[#F3C45B]">
                  Craft Formulation Upgrade
                </p>
                <p className="mt-0.5 font-display text-[17px] font-extrabold text-[#FAF8F2]">
                  Denser, Creamier &amp; Reduced-Sugar
                </p>
                <p className="mt-1 text-[14px] font-medium leading-snug text-[#FAF8F2]/88">
                  Real fruit &amp; sticky-rice chew across cones, tea pairings, cups, sticks &amp; 450g tubs.
                </p>
              </div>
            </motion.div>

            {/* 3 Image-Led Format Cards */}
            <div className="grid flex-1 min-h-0 grid-rows-3 gap-3">
              {packagingData.packagingCards.map((card, i) => {
                const meta = formatMeta[card.id] ?? {
                  title: card.formatName,
                  price: '20k–60k VND',
                  channel: card.channelTag,
                };
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.36 + i * 0.14,
                      ease: EASE,
                    }}
                    className="flex min-h-0 items-center gap-4 overflow-hidden rounded-xl border border-[#C59B27]/65 bg-[#FAF8F2] p-2.5 text-[#1F2419] shadow-[0_10px_24px_rgba(4,14,6,0.28)]"
                  >
                    <div className="flex h-full w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#C59B27]/35 bg-gradient-to-b from-[#FAF8F2] to-[#EFE7D4] p-1">
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-center pr-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-[17.5px] font-black text-[#1B4332]">
                          {meta.title}
                        </h3>
                        <span className="shrink-0 rounded bg-[#1B4332] px-2.5 py-0.5 font-display text-[13px] font-extrabold tabular-nums text-[#F3C45B]">
                          {meta.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px] font-bold text-[#3C7424]">
                        {card.formatName}
                      </p>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#5D6556]">
                        {meta.channel}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
