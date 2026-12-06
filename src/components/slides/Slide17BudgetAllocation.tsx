import { motion, AnimatePresence } from 'motion/react';
import { X, Info } from 'lucide-react';
import {
  SLIDE_17_DATA,
  type BudgetAllocationColumn,
  type BudgetAllocationRow,
} from '../../data/deckData';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface Slide17BudgetAllocationProps {
  selectedRowId: string | null;
  onSelectRow: (rowId: string | null) => void;
}

function getCategoryLabel(type: BudgetAllocationRow['categoryType']): string {
  switch (type) {
    case 'ATL':
      return 'ATL · Above-the-Line Media & Content';
    case 'BTL':
      return 'BTL · Trade, Activation & POSM';
    case 'CONTINGENCY':
      return 'Contingency Reserve';
    case 'OPS':
      return 'Non-MKT · Ops, R&D, Logistics & Legal';
    case 'RESERVE':
      return '10% Operational Risk Reserve';
  }
}

function BudgetLedgerColumn({
  column,
  onInspectRow,
}: {
  column: BudgetAllocationColumn;
  onInspectRow: (rowId: string) => void;
}) {
  const isOps = column.group === 'ops';

  return (
    <div
      className={`flex flex-1 min-h-0 flex-col rounded-xl px-[clamp(8px,0.82vw,13px)] py-[clamp(7px,0.8vh,12px)] ${
        isOps
          ? 'border border-[#F3C45B]/50 bg-[#163F1A]/92 shadow-[0_6px_16px_rgba(4,16,6,0.3)]'
          : 'border border-[#C6BBA6] bg-[#FAF6EE] shadow-[0_4px_12px_rgba(24,42,20,0.08)]'
      }`}
    >
      {/* Column Header Banner */}
      <div
        className={`flex shrink-0 flex-col items-center justify-center rounded-lg px-2.5 py-[clamp(5px,0.62vh,9px)] text-center shadow-[0_2px_6px_rgba(8,22,10,0.16)] ${
          isOps
            ? 'bg-gradient-to-r from-[#E0B14A] to-[#C88E26] text-[#112A13]'
            : 'bg-gradient-to-r from-[#C87616] to-[#B0610E] text-[#FCF8D0]'
        }`}
      >
        <h3 className="font-display text-[clamp(14px,min(1.22vw,2.05vh),19px)] font-black leading-tight tracking-tight">
          {column.headerTitle}
        </h3>
        <span
          className={`text-[clamp(10.5px,min(0.86vw,1.42vh),13px)] font-bold leading-tight ${
            isOps ? 'text-[#18381A]/90' : 'text-[#FCF8D0]/92'
          }`}
        >
          {column.headerSubtitle}
        </span>
      </div>

      {/* Subheaders: Activities / Expenses | Budget */}
      <div className="mt-[clamp(6px,0.65vh,10px)] mb-[clamp(5px,0.58vh,8px)] grid shrink-0 grid-cols-[1.24fr_1fr] gap-2">
        <div
          className={`flex items-center justify-center rounded-md py-[clamp(3.5px,0.45vh,6px)] font-display text-[clamp(11px,min(0.92vw,1.52vh),13.5px)] font-black uppercase tracking-[0.08em] ${
            isOps
              ? 'border border-[#F3C45B]/55 bg-[#0D2910] text-[#F3C45B]'
              : 'bg-gradient-to-b from-[#E1BC71] to-[#C99B3F] text-[#172A18]'
          }`}
        >
          {column.activityHeaderLabel}
        </div>
        <div
          className={`flex items-center justify-center rounded-md py-[clamp(3.5px,0.45vh,6px)] font-display text-[clamp(11px,min(0.92vw,1.52vh),13.5px)] font-black uppercase tracking-[0.08em] ${
            isOps
              ? 'border border-[#F3C45B]/55 bg-[#0D2910] text-[#F3C45B]'
              : 'bg-gradient-to-b from-[#E1BC71] to-[#C99B3F] text-[#172A18]'
          }`}
        >
          {column.amountHeaderLabel}
        </div>
      </div>

      {/* Ledger Rows — Expand proportionally to fill full column height */}
      <div className="flex flex-1 min-h-0 flex-col gap-[clamp(5px,0.68vh,9px)]">
        {column.rows.map((row) => {
          const isReserve = Boolean(row.isReserve);

          return (
            <button
              key={row.id}
              type="button"
              onClick={() => onInspectRow(row.id)}
              title={`Inspect ${row.label} scope (${row.amountDisplay})`}
              className="group grid flex-1 min-h-0 w-full cursor-pointer grid-cols-[1.24fr_1fr] items-stretch gap-2 text-left transition-transform duration-150 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F3C45B]"
            >
              {/* Left Box: Activity / Expense Name (wraps cleanly across 1–2 lines, no truncation) */}
              <div
                className={`flex min-w-0 items-center justify-center rounded-lg px-2 py-1 text-center transition-colors ${
                  isReserve
                    ? 'border border-dashed border-[#B86A14] bg-[#FFF5E0] text-[#5C3105] group-hover:bg-[#FDE8C4]'
                    : isOps
                    ? 'border border-[#C9BEA7] bg-[#F5EFE4] text-[#1F2419] group-hover:bg-white'
                    : 'border border-[#B7A98E] bg-white text-[#1F2419] group-hover:border-[#163F1A] group-hover:bg-[#F2ECE0]'
                }`}
              >
                <span
                  className={`font-display font-extrabold leading-[1.16] text-balance ${
                    isOps
                      ? 'text-[clamp(12.5px,min(1.08vw,1.76vh),16.5px)]'
                      : 'text-[clamp(11.8px,min(1vw,1.65vh),15.2px)]'
                  }`}
                >
                  {row.label}
                </span>
              </div>

              {/* Right Box: Budget Amount */}
              <div
                className={`flex min-w-0 items-center justify-center rounded-lg px-1.5 py-1 text-center transition-colors ${
                  isReserve
                    ? 'border border-[#8A4A0B] bg-[#9E570E] text-[#FCF8D0] group-hover:bg-[#B36616]'
                    : isOps
                    ? 'border border-[#F3C45B]/65 bg-[#0A220D] text-[#F3C45B] group-hover:border-[#F3C45B] group-hover:bg-[#103414]'
                    : 'border border-[#123315] bg-[#163F1A] text-[#FCF8D0] group-hover:bg-[#1E5324]'
                }`}
              >
                <span
                  className={`whitespace-nowrap font-display font-black leading-none tracking-tight tabular-nums ${
                    isOps
                      ? 'text-[clamp(12.8px,min(1.1vw,1.8vh),17px)]'
                      : 'text-[clamp(12px,min(1.02vw,1.68vh),15.8px)]'
                  }`}
                >
                  {row.amountDisplay}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Column Footer: % Share + Hairline Subtotal + Meta */}
      <div className="mt-auto shrink-0 pt-[clamp(7px,0.78vh,11px)]">
        <div className="flex items-end justify-between gap-2">
          <span
            className={`font-display text-[clamp(16px,min(1.38vw,2.25vh),22px)] font-black leading-none tabular-nums ${
              isOps ? 'text-[#F3C45B]' : 'text-[#163F1A]'
            }`}
          >
            {column.shareOfTotal}
          </span>

          <div
            className={`flex-1 max-w-[68%] border-t-2 pt-1 text-right ${
              isOps ? 'border-[#F3C45B]' : 'border-[#1F2419]'
            }`}
          >
            <span
              className={`block whitespace-nowrap font-display text-[clamp(15px,min(1.3vw,2.12vh),20.5px)] font-black leading-none tabular-nums ${
                isOps ? 'text-[#FCF8D0]' : 'text-[#111810]'
              }`}
            >
              {column.subtotalDisplay}
            </span>
          </div>
        </div>

        <p
          className={`mt-1 truncate text-right text-[clamp(10px,min(0.82vw,1.35vh),12px)] font-bold tabular-nums ${
            isOps ? 'text-[#EBF3DF]/85' : 'text-[#555C4E]'
          }`}
        >
          {column.footerMeta}
        </p>
      </div>
    </div>
  );
}

export function Slide17BudgetAllocation({
  selectedRowId,
  onSelectRow,
}: Slide17BudgetAllocationProps) {
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    headerLogoAlt,
    botanicalBgSrc,
    headerTotals,
    groupHeaders,
    columns,
  } = SLIDE_17_DATA;

  const imcColumns = columns.filter((col) => col.group === 'imc');
  const opsColumn = columns.find((col) => col.group === 'ops');

  let inspectedColumn: BudgetAllocationColumn | null = null;
  let inspectedRow: BudgetAllocationRow | null = null;
  if (selectedRowId) {
    for (const col of columns) {
      const match = col.rows.find((r) => r.id === selectedRowId);
      if (match) {
        inspectedColumn = col;
        inspectedRow = match;
        break;
      }
    }
  }

  return (
    <div className="relative z-10 flex h-full w-full flex-col gap-[clamp(6px,0.78vh,10px)] px-[clamp(14px,1.35vw,26px)] pt-[clamp(8px,0.9vh,12px)] pb-[clamp(8px,0.9vh,12px)]">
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A220E]/48 via-[#123819]/26 to-[#071A0A]/54" />
      </div>

      {/* UNIFIED TOP ACTION HEADER + DUAL HEADER TOTALS BADGE */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative z-10 flex shrink-0 items-center justify-between gap-4"
      >
        <div className="flex flex-1 min-w-0 items-center gap-4">
          <div className="flex shrink-0 items-center gap-3">
            <img
              src={headerLogoSrc}
              alt={headerLogoAlt}
              referrerPolicy="no-referrer"
              className="h-[clamp(42px,4.9vh,58px)] w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
            />
            <div className="h-[clamp(30px,3.6vh,42px)] w-px bg-[#FCF8D0]/45" />
            <div className="flex flex-col text-[clamp(12px,0.88vw,15px)] font-extrabold leading-[1.15] tracking-wide text-white">
              <span className="text-[#FCF8D0] tabular-nums">08</span>
              <span>BUDGET</span>
            </div>
          </div>

          <h1 className="flex-1 min-w-0 font-display text-[clamp(18px,min(1.6vw,2.7vh),26px)] font-black leading-[1.14] tracking-tight drop-shadow-[2px_2px_0_rgba(10,32,14,0.92)] text-balance">
            <span className="text-[#F3C45B]">{actionTitlePrefix}</span>{' '}
            <span className="text-[#FCF8D0]">{actionTitleBody}</span>
          </h1>
        </div>

        {/* DUAL HEADER TOTALS BADGE */}
        <div className="flex shrink-0 flex-col items-end rounded-xl border border-[#F3C45B]/80 bg-[#0D2910]/94 px-[clamp(10px,1.05vw,16px)] py-[clamp(5px,0.58vh,8px)] shadow-[0_6px_18px_rgba(4,16,6,0.42)]">
          <div className="flex items-center gap-[clamp(6px,0.65vw,10px)] whitespace-nowrap font-display text-[clamp(12px,min(0.98vw,1.62vh),15px)] font-bold">
            <span className="text-[#EBF3DF]">
              {headerTotals.imcLabel}:{' '}
              <strong className="font-black text-[#FCF8D0] tabular-nums">
                {headerTotals.imcValue}
              </strong>
            </span>
            <span aria-hidden="true" className="font-black text-[#F3C45B]">
              +
            </span>
            <span className="text-[#EBF3DF]">
              {headerTotals.opsLabel}:{' '}
              <strong className="font-black text-[#F3C45B] tabular-nums">
                {headerTotals.opsValue}
              </strong>
            </span>
            <span aria-hidden="true" className="font-black text-[#FCF8D0]">
              →
            </span>
            <span className="rounded-md bg-[#F3C45B] px-2.5 py-0.5 font-black text-[#0F2A12] tabular-nums shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
              {headerTotals.totalLabel}: {headerTotals.totalValue}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-[clamp(10px,0.78vw,11.8px)] font-semibold text-[#FCF8D0]/85 tabular-nums">
            <span>{headerTotals.capNote}</span>
            <span aria-hidden="true" className="text-[#F3C45B]">
              ·
            </span>
            <span>Click any row to inspect itemized scope</span>
          </div>
        </div>
      </motion.header>

      {/* 4-COLUMN GROUPED LEDGER STAGE (74fr IMC EXECUTION | 26fr OPS, R&D & LOGISTICS) */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 0.05, ease: EASE }}
        aria-label="4-Column Launch Budget Allocation Ledger"
        className="relative z-10 grid flex-1 min-h-0 grid-cols-[74fr_26fr] gap-[clamp(10px,0.95vw,15px)]"
      >
        {/* LEFT GROUPED ZONE: IMC MARKETING EXECUTION (3 COLUMNS) */}
        <div className="flex min-h-0 flex-col rounded-2xl border-2 border-[#C8B898] bg-[#EDE2CD]/96 px-[clamp(10px,0.95vw,15px)] py-[clamp(7px,0.8vh,11px)] shadow-[0_12px_28px_rgba(6,18,8,0.34)]">
          <div className="mb-[clamp(6px,0.65vh,9px)] flex shrink-0 items-baseline justify-between gap-3 border-b-2 border-[#163F1A]/85 pb-1.5">
            <h2 className="whitespace-nowrap font-display text-[clamp(11.5px,min(0.98vw,1.64vh),15.5px)] font-black uppercase tracking-[0.05em] text-[#163F1A] tabular-nums">
              {groupHeaders.imcTitle}
            </h2>
            <span className="shrink-0 whitespace-nowrap font-display text-[clamp(10px,min(0.8vw,1.34vh),12.5px)] font-bold text-[#4B5243] tabular-nums">
              Cap: 8.00B₫ · Unallocated Buffer: 467.5M₫
            </span>
          </div>

          <div className="grid flex-1 min-h-0 grid-cols-3 gap-[clamp(8px,0.85vw,13px)]">
            {imcColumns.map((col) => (
              <BudgetLedgerColumn
                key={col.id}
                column={col}
                onInspectRow={(rowId) => onSelectRow(rowId)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT GROUPED ZONE: OPERATIONS, R&D & LOGISTICS (1 COLUMN) */}
        {opsColumn && (
          <div className="flex min-h-0 flex-col rounded-2xl border-2 border-[#F3C45B]/85 bg-gradient-to-b from-[#133A17] to-[#0C260F] px-[clamp(10px,0.95vw,15px)] py-[clamp(7px,0.8vh,11px)] shadow-[0_12px_28px_rgba(4,16,6,0.44)]">
            <div className="mb-[clamp(6px,0.65vh,9px)] flex shrink-0 flex-col border-b-2 border-[#F3C45B]/65 pb-1.5">
              <h2 className="truncate font-display text-[clamp(11.5px,min(0.98vw,1.62vh),15px)] font-black uppercase tracking-[0.04em] text-[#F3C45B] tabular-nums">
                {groupHeaders.opsTitle}
              </h2>
              <span className="truncate font-display text-[clamp(10px,min(0.78vw,1.3vh),12px)] font-bold text-[#FCF8D0]/85">
                {groupHeaders.opsMeta}
              </span>
            </div>

            <div className="flex flex-1 min-h-0 flex-col">
              <BudgetLedgerColumn
                column={opsColumn}
                onInspectRow={(rowId) => onSelectRow(rowId)}
              />
            </div>
          </div>
        )}
      </motion.section>

      {/* ITEMIZED LINE-ITEM INSPECTOR MODAL */}
      <AnimatePresence>
        {inspectedRow && inspectedColumn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="budget-row-modal-title"
            onClick={() => onSelectRow(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061508]/75 p-6 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[84vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-[#F3C45B] bg-[#FAF6EE] text-[#1F2419] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 bg-[#163F1A] px-6 py-4 text-[#FCF8D0]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-[#F3C45B]">
                    <span>{inspectedColumn.headerTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{getCategoryLabel(inspectedRow.categoryType)}</span>
                  </div>
                  <h3
                    id="budget-row-modal-title"
                    className="mt-1 font-display text-xl font-black tracking-tight text-[#FCF8D0]"
                  >
                    {inspectedRow.label}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="rounded-lg border border-[#F3C45B]/70 bg-[#0D2910] px-3 py-1.5 text-right">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F3C45B]">
                      Allocated Subtotal
                    </span>
                    <span className="font-display text-lg font-black text-[#FCF8D0] tabular-nums">
                      {inspectedRow.amountDisplay}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRow(null)}
                    aria-label="Close budget breakdown"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FCF8D0]/30 bg-[#0D2910]/70 text-[#FCF8D0] transition-colors hover:bg-[#F3C45B] hover:text-[#112A13] focus-visible:outline-2 focus-visible:outline-[#F3C45B]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal Table */}
              <div className="overflow-y-auto px-6 py-4">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#C6BBA6] font-display text-[11px] font-black uppercase tracking-[0.08em] text-[#555C4E]">
                      <th className="py-2 pr-3">Itemized Scope</th>
                      <th className="py-2 px-3 whitespace-nowrap">Timing</th>
                      <th className="py-2 px-3 whitespace-nowrap">Qty / Spec</th>
                      <th className="py-2 px-3 text-right whitespace-nowrap">Unit Cost</th>
                      <th className="py-2 pl-3 text-right whitespace-nowrap">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFD5C3]">
                    {inspectedRow.details.map((detail, idx) => (
                      <tr key={idx} className="align-top">
                        <td className="py-3 pr-3 font-medium text-[#1F2419]">
                          {detail.item}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-xs font-semibold text-[#4B5243]">
                          {detail.timing}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-xs font-bold text-[#163F1A] tabular-nums">
                          {detail.qtySpec}
                        </td>
                        <td className="py-3 px-3 text-right whitespace-nowrap text-xs font-semibold text-[#4B5243] tabular-nums">
                          {detail.unitCost}
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap font-display text-sm font-black text-[#163F1A] tabular-nums">
                          {detail.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-[#D8CEBA] bg-[#EFE6D5] px-6 py-3 text-xs text-[#4B5243]">
                <div className="flex items-center gap-2 font-medium">
                  <Info className="h-3.5 w-3.5 text-[#163F1A]" aria-hidden="true" />
                  <span>
                    Pure launch cost allocation · Press Esc or click outside to close
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectRow(null)}
                  className="rounded-lg bg-[#163F1A] px-3.5 py-1.5 font-display text-xs font-bold text-[#FCF8D0] transition-colors hover:bg-[#1E5324]"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
