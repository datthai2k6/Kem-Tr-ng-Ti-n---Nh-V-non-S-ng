import { motion } from 'motion/react';
import { Eye, Layers } from 'lucide-react';
import {
  SLIDE_4_COMPETITIVE_DATA,
  CompetitiveCriterionRow,
} from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface Slide4CompetitiveLandscapeProps {
  activeRowIndex: number;
  isFocusMode: boolean;
  onSelectRow: (rowIndex: number) => void;
  onToggleFocusMode: () => void;
}

export function Slide4CompetitiveLandscape({
  activeRowIndex,
  isFocusMode,
  onSelectRow,
  onToggleFocusMode,
}: Slide4CompetitiveLandscapeProps) {
  const { actionTitle, brands, rows } = SLIDE_4_COMPETITIVE_DATA;
  const safeRowIndex = Math.max(0, Math.min(activeRowIndex, rows.length - 1));

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between gap-[clamp(8px,1.1vh,16px)] px-[clamp(14px,1.4vw,26px)] py-[clamp(10px,1.2vh,18px)]">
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

      {/* FULL-STAGE 8-COLUMN × 7-ROW LOGO TABLE (Full Table by Default, Larger Logos & Larger Cell Copy) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
        aria-label="Competitive Landscape Matrix"
        className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-2xl border border-[#D9D2C4] bg-[#F7F3EE] kt-card-shadow"
      >
        <div className="flex-1 min-h-0 overflow-hidden">
          <table className="h-full w-full table-fixed border-collapse">
            <colgroup>
              <col className="w-[14.2%]" />
              {brands.map((brand) => (
                <col
                  key={brand.key}
                  className={brand.isOurBrand ? 'w-[13.8%]' : 'w-[12%]'}
                />
              ))}
            </colgroup>

            {/* ROW 1: Criteria Header + 7 Larger Official Brand Logos */}
            <thead>
              <tr className="border-b-2 border-[#D9D2C4] bg-[#FAF7F2]">
                <th
                  scope="col"
                  className="border-r border-[#D9D2C4] px-3 py-2 text-left align-middle"
                >
                  <div className="flex flex-col items-start justify-center gap-1.5">
                    <span className="text-[clamp(14px,1.08vw,18px)] font-black uppercase tracking-wider text-[#3C7424]">
                      Criteria
                    </span>
                    <button
                      type="button"
                      onClick={onToggleFocusMode}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11.5px] font-bold whitespace-nowrap transition-colors ${
                        isFocusMode
                          ? 'border-[#3C7424] bg-[#3C7424] text-[#FCF8D0]'
                          : 'border-[#D9D2C4] bg-white text-[#5D6556] hover:border-[#3C7424] hover:text-[#1F2419]'
                      }`}
                    >
                      {isFocusMode ? (
                        <>
                          <Eye className="h-3 w-3" />
                          <span>Show Full Table</span>
                        </>
                      ) : (
                        <>
                          <Layers className="h-3 w-3" />
                          <span>Focus 1 Row</span>
                        </>
                      )}
                    </button>
                  </div>
                </th>

                {brands.map((brand) => (
                  <th
                    key={brand.key}
                    scope="col"
                    className={`border-r last:border-r-0 border-[#D9D2C4] p-1.5 align-middle ${
                      brand.isOurBrand ? 'bg-[#3C7424]' : 'bg-[#FAF7F2]'
                    }`}
                  >
                    <div
                      className={`mx-auto flex h-[clamp(64px,8.6vh,98px)] w-full items-center justify-center overflow-hidden rounded-lg px-1.5 py-1 ${
                        brand.isOurBrand
                          ? 'bg-[#3C7424]'
                          : 'border border-[#E4D8C0]'
                      }`}
                      style={
                        brand.isOurBrand
                          ? undefined
                          : { backgroundColor: brand.headerBg }
                      }
                    >
                      <img
                        src={brand.logoSrc}
                        alt={brand.logoAlt}
                        referrerPolicy="no-referrer"
                        className={`max-h-[92%] max-w-[94%] object-contain ${brand.logoScaleClass ?? ''}`}
                      />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* ROWS 2–7: 6 Comparison Criteria */}
            <tbody>
              {rows.map((row: CompetitiveCriterionRow, rowIdx: number) => {
                const isActive = rowIdx === safeRowIndex;
                const isExpanded = !isFocusMode || isActive;

                return (
                  <tr
                    key={row.id}
                    onClick={() => onSelectRow(rowIdx)}
                    className={`border-b last:border-b-0 border-[#D9D2C4] transition-colors duration-150 ${
                      isFocusMode
                        ? isActive
                          ? 'cursor-pointer bg-white'
                          : 'cursor-pointer bg-[#EFE9DD]/65 hover:bg-[#EFE9DD]'
                        : rowIdx % 2 === 0
                          ? 'bg-white'
                          : 'bg-[#FAF7F2]'
                    }`}
                    style={
                      isFocusMode
                        ? { height: isActive ? '54%' : '9.2%' }
                        : undefined
                    }
                  >
                    {/* Column 1: Criterion Title */}
                    <th
                      scope="row"
                      className={`border-r border-[#D9D2C4] px-3.5 text-left align-middle transition-colors ${
                        isFocusMode && isActive
                          ? 'bg-[#FCF8D0] text-[#1F2419]'
                          : 'bg-[#F7F3EE] text-[#1F2419]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`tabular-nums text-[clamp(12px,0.9vw,15px)] font-extrabold ${
                            !isFocusMode || isActive
                              ? 'text-[#3C7424]'
                              : 'text-[#8C8476]'
                          }`}
                        >
                          {row.stepNumber}
                        </span>
                        <span
                          className={`font-display leading-tight ${
                            !isFocusMode || isActive
                              ? 'text-[clamp(14.5px,1.12vw,19.5px)] font-black text-[#1F2419]'
                              : 'text-[clamp(13px,0.95vw,16px)] font-bold text-[#5D6556]'
                          }`}
                        >
                          {row.criteria}
                        </span>
                      </div>
                    </th>

                    {/* Columns 2–8: Brand Comparison Cells */}
                    {brands.map((brand) => {
                      const cellText = row.values[brand.key];
                      const isOurBrand = Boolean(brand.isOurBrand);
                      const isGapHighlight =
                        isOurBrand && Boolean(row.ourGapFlag);

                      return (
                        <td
                          key={brand.key}
                          className={`border-r last:border-r-0 border-[#D9D2C4] px-3 align-middle transition-colors ${
                            isExpanded ? 'py-2' : 'py-1'
                          } ${
                            isOurBrand
                              ? !isFocusMode || isActive
                                ? 'bg-[#FCF8D0]/85'
                                : 'bg-[#FCF8D0]/30'
                              : ''
                          }`}
                        >
                          {isExpanded ? (
                            <div
                              className={`whitespace-pre-line tabular-nums leading-[1.28] ${
                                isFocusMode
                                  ? 'text-[clamp(15px,1.18vw,20px)] font-bold'
                                  : 'text-[clamp(14px,1.06vw,18.5px)] font-bold'
                              } ${
                                isGapHighlight
                                  ? 'font-extrabold text-[#B4432C]'
                                  : isOurBrand
                                    ? 'font-extrabold text-[#1F2419]'
                                    : 'text-[#1F2419]'
                              }`}
                            >
                              {cellText}
                            </div>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="block text-center text-[13px] font-bold tracking-widest text-[#CFC7B7] select-none"
                            >
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
}
