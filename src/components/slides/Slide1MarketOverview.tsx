import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  PieChart,
  Pie,
} from 'recharts';
import { SLIDE_1_DATA, SegmentId, SegmentDetail } from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ResponsiveDonutProps {
  data: { name: string; value: number; color: string }[];
  centerValue: string;
  sizeClass?: string;
  centerTextClass?: string;
}

function ResponsiveDonut({
  data,
  centerValue,
  sizeClass = 'w-[clamp(76px,7vw,122px)] h-[clamp(76px,7vw,122px)]',
  centerTextClass = 'text-[clamp(16px,1.35vw,24px)]',
}: ResponsiveDonutProps) {
  return (
    <div
      className={`relative shrink-0 flex items-center justify-center ${sizeClass}`}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            startAngle={90}
            endAngle={-270}
            innerRadius="58%"
            outerRadius="92%"
            stroke="#FFFFFF"
            strokeWidth={1.5}
            isAnimationActive={true}
            animationDuration={650}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(val) => [`${val ?? ''}%`, 'Share']}
            contentStyle={{
              backgroundColor: '#F7F3EE',
              borderColor: '#3C7424',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
              color: '#1F2419',
              padding: '4px 10px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <span
        className={`pointer-events-none absolute font-black tabular-nums text-[#1F2419] ${centerTextClass}`}
      >
        {centerValue}
      </span>
    </div>
  );
}

interface Slide1MarketOverviewProps {
  selectedSegment?: SegmentId;
  onSelectSegment?: (segment: SegmentId) => void;
}

export function Slide1MarketOverview({
  selectedSegment: controlledSegment,
  onSelectSegment,
}: Slide1MarketOverviewProps = {}) {
  const [internalSegment, setInternalSegment] = useState<SegmentId>('impulse');
  const selectedSegment = controlledSegment ?? internalSegment;
  const setSelectedSegment = onSelectSegment ?? setInternalSegment;
  const activeSegment: SegmentDetail = SLIDE_1_DATA.segments[selectedSegment];

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,1.1vh,16px)] px-[clamp(16px,1.5vw,28px)] py-[clamp(10px,1.2vh,20px)]">
      {/* HEADER ZONE: Original Kem Tràng Tiền Since 1958 Logo + Stacked Label + Full-Width Action Title */}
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
            <span className="text-[#FCF8D0] tabular-nums">01</span>
            <span>Market</span>
            <span>Overview</span>
          </div>
        </div>

        {/* Action Title */}
        <h1 className="flex-1 min-w-0 font-display text-[clamp(24px,2.25vw,40px)] font-black leading-[1.12] tracking-tight text-[#FCF8D0] kt-headline-shadow">
          {SLIDE_1_DATA.actionTitle}
        </h1>
      </motion.header>

      {/* THREE-COLUMN ASYMMETRIC BENTO GRID (30fr | 32fr | 38fr) */}
      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[30fr_32fr_38fr] gap-[clamp(12px,1.1vw,22px)]">
        {/* COLUMN 1: 1.1 MARKET SIZE & STEADY GROWTH TRAJECTORY */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          aria-label="Market Size and Growth Trajectory"
          className="flex flex-col justify-between rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(14px,1.3vw,24px)] kt-card-shadow min-h-0"
        >
          <div className="flex items-baseline justify-between gap-2 shrink-0">
            <h2 className="font-display text-[clamp(16px,1.18vw,22px)] font-black text-[#1F2419] whitespace-nowrap">
              1.1 Market Size ($M)
            </h2>
            <span className="text-[clamp(12px,0.82vw,14.5px)] font-bold text-[#5D6556] whitespace-nowrap">
              {SLIDE_1_DATA.marketGrowthSource}
            </span>
          </div>

          {/* Recharts Bar Chart with Direct Data Labels & Integrated Diagonal CAGR Trend Arrow */}
          <div className="relative flex-1 min-h-[190px] my-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SLIDE_1_DATA.marketGrowth}
                margin={{ top: 42, right: 20, left: 20, bottom: 8 }}
                barCategoryGap="22%"
              >
                <XAxis
                  dataKey="year"
                  axisLine={{ stroke: '#D9D2C4', strokeWidth: 2 }}
                  tickLine={false}
                  tick={{
                    fill: '#1F2419',
                    fontSize: 17,
                    fontWeight: 800,
                    fontFamily: 'Montserrat, sans-serif',
                  }}
                />
                <YAxis hide domain={[0, 495]} />
                <Tooltip
                  cursor={{ fill: 'rgba(94, 156, 79, 0.08)' }}
                  formatter={(value) => [`$${value ?? ''}M`, 'Market Size']}
                  contentStyle={{
                    backgroundColor: '#FCF8D0',
                    borderColor: '#3C7424',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#1F2419',
                  }}
                />
                <Bar
                  dataKey="value"
                  maxBarSize={140}
                  radius={[10, 10, 0, 0]}
                  isAnimationActive={true}
                  animationDuration={700}
                >
                  {SLIDE_1_DATA.marketGrowth.map((entry) => (
                    <Cell key={entry.year} fill={entry.fill} />
                  ))}
                  <LabelList
                    dataKey="label"
                    position="top"
                    offset={12}
                    style={{
                      fill: '#1F2419',
                      fontSize: '21px',
                      fontWeight: 900,
                      fontFamily: 'Montserrat, sans-serif',
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* Integrated Diagonal Trend Arrow + CAGR = 7.39% */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="kt-cagr-arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="4.5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0.5 L5,3 L0,5.5 Z" fill="#1F2419" />
                </marker>
              </defs>
              <line
                x1="28"
                y1="62"
                x2="72"
                y2="36"
                stroke="#1F2419"
                strokeWidth="2.8"
                vectorEffect="non-scaling-stroke"
                markerEnd="url(#kt-cagr-arrow)"
              />
            </svg>
            <div className="pointer-events-none absolute left-[50%] top-[44%] -translate-x-1/2 -translate-y-1/2 -rotate-[22deg] rounded-md bg-[#FCF8D0] px-2.5 py-1 border border-[#3C7424]/50 shadow-xs">
              <span className="text-[clamp(13.5px,1.05vw,19px)] font-black tabular-nums text-[#1F2419] whitespace-nowrap">
                CAGR = 7.39%
              </span>
            </div>
          </div>

          {/* Kraft Growth Phase Normalization Box */}
          <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#E4D8C0] border border-[#D9D2C4] px-4 py-3 shrink-0">
            <div>
              <p className="text-[clamp(12px,0.85vw,15px)] font-bold text-[#5D6556]">
                {SLIDE_1_DATA.growthPhases[0].period}
              </p>
              <p className="font-condensed text-[clamp(24px,1.85vw,34px)] leading-tight text-[#1F2419] tabular-nums">
                {SLIDE_1_DATA.growthPhases[0].cagr}
              </p>
              <p className="text-[clamp(12px,0.82vw,14.5px)] font-semibold text-[#3C4830]">
                {SLIDE_1_DATA.growthPhases[0].note}
              </p>
            </div>
            <div className="border-l border-[#B0A494] pl-4">
              <p className="text-[clamp(12px,0.85vw,15px)] font-bold text-[#5D6556]">
                {SLIDE_1_DATA.growthPhases[1].period}
              </p>
              <p className="font-condensed text-[clamp(24px,1.85vw,34px)] leading-tight text-[#3C7424] tabular-nums">
                {SLIDE_1_DATA.growthPhases[1].cagr}
              </p>
              <p className="text-[clamp(12px,0.82vw,14.5px)] font-semibold text-[#3C4830]">
                {SLIDE_1_DATA.growthPhases[1].note}
              </p>
            </div>
          </div>
        </motion.section>

        {/* COLUMN 2: 1.2 & 1.3 SEGMENT BREAKDOWN WITH PRODUCT STICKER SHOWCASE */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          aria-label="Market Segment Breakdown"
          className="flex flex-col justify-between gap-[clamp(10px,1.1vh,16px)] rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(14px,1.3vw,24px)] kt-card-shadow min-h-0"
        >
          {/* Header + Interactive Segmented Control */}
          <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
            <h2 className="font-display text-[clamp(17px,1.25vw,23px)] font-black text-[#1F2419]">
              Segment Breakdown
            </h2>
            <div
              className="flex items-center gap-1 rounded-lg bg-[#E4D8C0] p-1"
              role="tablist"
              aria-label="Segment selector"
            >
              {(['impulse', 'take-home'] as SegmentId[]).map((segId) => {
                const seg = SLIDE_1_DATA.segments[segId];
                const isSelected = selectedSegment === segId;
                return (
                  <button
                    key={segId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedSegment(segId)}
                    className={`rounded-md px-3 py-1.5 text-[clamp(12px,0.85vw,14.5px)] font-extrabold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#3C7424] text-[#FCF8D0] shadow-xs'
                        : 'text-[#1F2419] hover:bg-white/60'
                    }`}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Recharts Donut + Share Legend */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="relative shrink-0 flex items-center justify-center w-[clamp(132px,12.5vw,200px)] h-[clamp(132px,12.5vw,200px)]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SLIDE_1_DATA.segmentPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    startAngle={90}
                    endAngle={-270}
                    innerRadius="56%"
                    outerRadius="92%"
                    stroke="#F7F3EE"
                    strokeWidth={2.5}
                    onClick={(_, index) => {
                      const clicked = SLIDE_1_DATA.segmentPieData[index];
                      if (
                        clicked &&
                        (clicked.id === 'impulse' || clicked.id === 'take-home')
                      ) {
                        setSelectedSegment(clicked.id);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {SLIDE_1_DATA.segmentPieData.map((entry) => {
                      const isFocused =
                        entry.id === selectedSegment || entry.id === 'other';
                      return (
                        <Cell
                          key={entry.id}
                          fill={entry.color}
                          opacity={isFocused ? 1 : 0.45}
                        />
                      );
                    })}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`~${val ?? ''}%`, 'Market Share']}
                    contentStyle={{
                      backgroundColor: '#FCF8D0',
                      borderColor: '#3C7424',
                      borderRadius: '8px',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: '#1F2419',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-condensed text-[clamp(26px,2.1vw,40px)] leading-none text-[#1F2419] tabular-nums">
                  {activeSegment.shareDisplay}
                </span>
                <span className="mt-0.5 text-[clamp(11px,0.8vw,14px)] font-extrabold text-[#3C7424] tabular-nums">
                  {activeSegment.cagr}
                </span>
              </div>
            </div>

            {/* Segment Legend Rows */}
            <div className="flex-1 min-w-0 space-y-2">
              {SLIDE_1_DATA.segmentPieData.map((item) => {
                const clickable = item.id === 'impulse' || item.id === 'take-home';
                const active = item.id === selectedSegment;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!clickable}
                    onClick={() =>
                      clickable && setSelectedSegment(item.id as SegmentId)
                    }
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors duration-150 ${
                      active
                        ? 'bg-[#FCF8D0] border border-[#3C7424]/50'
                        : clickable
                          ? 'hover:bg-[#E4D8C0]/55 border border-transparent'
                          : 'opacity-75 cursor-default border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[clamp(13px,0.95vw,16.5px)] font-bold text-[#1F2419] truncate">
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="font-extrabold text-[clamp(13.5px,1vw,17.5px)] tabular-nums text-[#1F2419]">
                      ~{item.value}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Segment Detail + Expanded Kem Tràng Tiền Product Sticker Showcase */}
          <div className="flex flex-1 min-h-0 flex-col justify-between rounded-xl bg-[#FCF8D0]/85 border border-[#D9D2C4] p-[clamp(12px,1.15vw,20px)]">
            <div className="flex items-baseline justify-between gap-2 border-b border-[#D9D2C4]/70 pb-2">
              <h3 className="font-display text-[clamp(15.5px,1.12vw,20px)] font-black text-[#3C7424] leading-tight">
                {activeSegment.title}
              </h3>
              <span className="text-[clamp(13px,0.95vw,16.5px)] font-extrabold text-[#1F2419] tabular-nums whitespace-nowrap shrink-0">
                {activeSegment.cagr}
              </span>
            </div>

            <div className="flex flex-1 min-h-0 items-center justify-between gap-3 py-1.5">
              <ul className="flex-1 min-w-0 space-y-[clamp(8px,1.2vh,16px)] text-[clamp(14px,1.08vw,19px)] font-semibold text-[#1F2419] leading-[1.35]">
                {activeSegment.drivers.map((driver) => (
                  <li key={driver} className="flex items-start gap-2.5">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-xs bg-[#3C7424]" />
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>

              {/* Expanded Product Sticker Cut-Out(s) */}
              <div className="flex shrink-0 flex-col items-center justify-center w-[clamp(112px,10.5vw,175px)]">
                {selectedSegment === 'impulse' && activeSegment.secondaryImageSrc ? (
                  <div className="relative flex items-end justify-center h-[clamp(96px,13vh,165px)] w-full">
                    <img
                      src={activeSegment.imageSrc}
                      alt={activeSegment.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-[clamp(96px,13vh,165px)] w-auto object-contain kt-sticker-cutout -rotate-6 -mr-5 z-10 transition-transform duration-200 hover:rotate-0"
                    />
                    <img
                      src={activeSegment.secondaryImageSrc}
                      alt={activeSegment.secondaryImageAlt ?? ''}
                      referrerPolicy="no-referrer"
                      className="h-[clamp(74px,10vh,130px)] w-auto object-contain kt-sticker-cutout rotate-6 z-20 transition-transform duration-200 hover:rotate-0"
                    />
                  </div>
                ) : (
                  <div className="rounded-lg border-4 border-white shadow-md -rotate-3 overflow-hidden bg-white transition-transform duration-200 hover:rotate-0">
                    <img
                      src={activeSegment.imageSrc}
                      alt={activeSegment.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-[clamp(88px,12vh,150px)] w-[clamp(88px,12vh,150px)] object-cover"
                    />
                  </div>
                )}
                <span className="mt-1.5 text-[clamp(11.5px,0.82vw,14px)] font-extrabold text-[#3C4830] text-center whitespace-nowrap">
                  {activeSegment.productCaption}
                </span>
              </div>
            </div>

            <p className="text-[clamp(11.5px,0.82vw,14px)] font-bold text-[#5D6556] leading-tight border-t border-[#D9D2C4]/70 pt-2">
              Source: {activeSegment.source}
            </p>
          </div>
        </motion.section>

        {/* COLUMN 3: 2.1–2.3 CONSUMER BEHAVIORAL SHIFTS (RESPONSIVE PIE CHARTS + OVERSIZED CAGR) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
          aria-label="Consumer Behavioral Shifts"
          className="flex flex-col justify-between gap-[clamp(10px,1.1vh,16px)] rounded-2xl bg-[#F7F3EE] border border-[#D9D2C4] p-[clamp(14px,1.3vw,24px)] kt-card-shadow min-h-0"
        >
          <div className="flex items-baseline justify-between gap-2 shrink-0">
            <h2 className="font-display text-[clamp(17px,1.25vw,23px)] font-black text-[#1F2419]">
              2. Consumer Behavioral Shifts
            </h2>
            <span className="text-[clamp(12px,0.82vw,14.5px)] font-bold text-[#5D6556] whitespace-nowrap">
              2024–2033F Drivers
            </span>
          </div>

          {/* 2x2 Visual Grid Filling Full Height Cleanly */}
          <div className="grid flex-1 min-h-0 grid-cols-2 grid-rows-2 gap-[clamp(10px,0.9vw,16px)]">
            {/* 2.1a Sensory Richness Pie */}
            <div className="flex flex-col justify-between rounded-xl bg-white border border-[#D9D2C4] p-[clamp(12px,1.05vw,18px)]">
              <div className="flex items-center gap-3">
                <ResponsiveDonut
                  data={SLIDE_1_DATA.behavioralShifts.sensoryPie}
                  centerValue="87%"
                />
                <div className="min-w-0">
                  <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                    2.1 Sensory Focus
                  </p>
                  <p className="text-[clamp(14.5px,1.08vw,19px)] font-extrabold text-[#1F2419] leading-tight mt-0.5">
                    Flavor &amp; Texture Priority
                  </p>
                </div>
              </div>
              <p className="text-[clamp(13.5px,1.06vw,18.5px)] font-semibold text-[#1F2419] leading-snug">
                87% prioritize sensory richness (creaminess, authentic taste).
              </p>
              <p className="text-[clamp(11.5px,0.82vw,14px)] font-bold text-[#5D6556]">
                Mondelez, 2024
              </p>
            </div>

            {/* 2.1b Purchasing Power Pie */}
            <div className="flex flex-col justify-between rounded-xl bg-white border border-[#D9D2C4] p-[clamp(11px,0.95vw,16px)] overflow-hidden">
              <div className="flex items-center gap-2.5 min-w-0">
                <ResponsiveDonut
                  data={SLIDE_1_DATA.behavioralShifts.purchasingPowerPie}
                  centerValue="69.6%"
                  centerTextClass="text-[clamp(14px,1.15vw,21px)]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                    2.1 Income
                  </p>
                  <p className="text-[clamp(14px,1.08vw,19px)] font-extrabold text-[#1F2419] leading-tight mt-0.5">
                    Premium Buying Power
                  </p>
                </div>
              </div>
              <p className="text-[clamp(13.5px,1.06vw,18.5px)] font-semibold text-[#1F2419] leading-snug">
                38.9% High-Income + 30.7% Mid-Income hold strong WTP.
              </p>
              <p className="text-[clamp(11.5px,0.82vw,14px)] font-bold text-[#5D6556]">
                Statista, 2026
              </p>
            </div>

            {/* 2.2 Reduced-Sugar F&B Growth (Oversized CAGR) + Natural Sweetness Pie */}
            <div className="flex flex-col justify-between rounded-xl bg-[#FCF8D0]/75 border border-[#3C7424]/45 p-[clamp(12px,1.05vw,18px)]">
              <div>
                <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                  2.2 Healthier Indulgence
                </p>
                <p className="mt-0.5 font-condensed text-[clamp(30px,2.45vw,46px)] leading-none text-[#3C7424] tabular-nums">
                  10.2% CAGR
                </p>
                <p className="text-[clamp(13px,0.98vw,17px)] font-bold text-[#1F2419] leading-tight mt-1">
                  APAC Reduced-Sugar F&amp;B Growth (2026–2033F)
                </p>
              </div>

              <div className="flex items-center gap-2.5 my-1">
                <ResponsiveDonut
                  data={SLIDE_1_DATA.behavioralShifts.naturalSugarPie}
                  centerValue="47%"
                  sizeClass="w-[clamp(62px,5.8vw,98px)] h-[clamp(62px,5.8vw,98px)]"
                  centerTextClass="text-[clamp(14px,1.15vw,20px)]"
                />
                <p className="text-[clamp(13px,1vw,17.5px)] font-semibold text-[#1F2419] leading-snug">
                  47% open to natural low-sugar options.
                </p>
              </div>
              <p className="text-[clamp(11.5px,0.8vw,14px)] font-bold text-[#5D6556]">
                Grand View Horizon, 2026; Mondelez
              </p>
            </div>

            {/* 2.3 Social-First Visual Appeal Pie */}
            <div className="flex flex-col justify-between rounded-xl bg-white border border-[#D9D2C4] p-[clamp(12px,1.05vw,18px)]">
              <div className="flex items-center gap-3">
                <ResponsiveDonut
                  data={SLIDE_1_DATA.behavioralShifts.socialDiscoveryPie}
                  centerValue="80%"
                />
                <div className="min-w-0">
                  <p className="text-[clamp(11px,0.78vw,13.5px)] font-extrabold uppercase tracking-wide text-[#3C7424]">
                    2.3 Social-First
                  </p>
                  <p className="text-[clamp(14.5px,1.1vw,19.5px)] font-extrabold text-[#1F2419] leading-tight mt-0.5">
                    Social Media Discovery
                  </p>
                </div>
              </div>
              <p className="text-[clamp(13.5px,1.06vw,18.5px)] font-semibold text-[#1F2419] leading-snug">
                80% discover new desserts online; Gen Z demands photogenic appeal.
              </p>
              <p className="text-[clamp(11.5px,0.82vw,14px)] font-bold text-[#5D6556]">
                Mondelez, 2024
              </p>
            </div>
          </div>
        </motion.section>
      </div>

      {/* KEY TAKEAWAY SYNTHESIS BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
        className="flex shrink-0 items-center gap-[clamp(14px,1.4vw,24px)] rounded-xl bg-[#FCF8D0] border-2 border-[#3C7424] px-[clamp(18px,1.8vw,32px)] py-[clamp(14px,1.75vh,26px)] kt-card-shadow"
      >
        <img
          src="/assets/aistudio/stamp-35trangtien_4c4e3daf.png"
          alt="35 Tràng Tiền postmark stamp"
          referrerPolicy="no-referrer"
          className="h-[clamp(52px,6vh,76px)] w-[clamp(52px,6vh,76px)] shrink-0 object-contain opacity-90 -rotate-6"
        />
        <p className="text-[clamp(16.5px,1.38vw,24px)] font-bold text-[#1F2419] leading-[1.32]">
          <span className="mr-2.5 font-black uppercase tracking-wide text-[#3C7424]">
            Key Takeaway:
          </span>
          {SLIDE_1_DATA.keyTakeaway}
        </p>
      </motion.div>
    </div>
  );
}
