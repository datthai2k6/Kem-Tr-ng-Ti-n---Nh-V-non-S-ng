import { useState } from 'react';
import {
  X,
  ArrowUpRight,
  Clock,
  FileDown,
  Layers,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DECK_SLIDES } from '../data/deckData';
import type { ExportPptxViewState } from '../utils/pptxShared';
import { exportSlidesToPptx, type PptxExportMode } from '../utils/exportPptx';

interface SlideOverviewDrawerProps {
  isOpen: boolean;
  activeSlideIndex: number;
  exportViewState: ExportPptxViewState;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function SlideOverviewDrawer({
  isOpen,
  activeSlideIndex,
  exportViewState,
  onSelectSlide,
  onClose,
}: SlideOverviewDrawerProps) {
  const [exportingMode, setExportingMode] = useState<PptxExportMode | null>(
    null
  );
  const [exportError, setExportError] = useState<string | null>(null);

  const activeSlide = DECK_SLIDES[activeSlideIndex];
  const isCurrentPptxExportable =
    activeSlide?.status === 'ready' && activeSlide.slideIndex <= 17;
  const currentCode = activeSlide
    ? activeSlide.subSlideCount > 1
      ? `${activeSlide.sectionCode}.${activeSlide.subSlideIndex}`
      : activeSlide.sectionCode
    : '01';
  const readyPptxCount = DECK_SLIDES.filter(
    (s) => s.status === 'ready' && s.slideIndex <= 17
  ).length;

  const handleExport = async (mode: PptxExportMode) => {
    if (exportingMode) return;
    setExportError(null);
    setExportingMode(mode);
    try {
      await exportSlidesToPptx(mode, activeSlideIndex, exportViewState);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to generate PPTX file.';
      setExportError(message);
    } finally {
      setExportingMode(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2419]/75 backdrop-blur-xs p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Deck Overview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F7F3EE] border-2 border-[#3C7424] p-6 kt-card-shadow text-[#1F2419]"
          >
            {/* Modal Header with Original Kem Tràng Tiền Green Logo + PPTX Export Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9D2C4] pb-4 mb-5">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/aistudio/logo-green_2cd60355.png"
                  alt="Kem Tràng Tiền Since 1958"
                  referrerPolicy="no-referrer"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <h2 className="font-display text-xl font-black uppercase tracking-tight text-[#1F2419]">
                    Nhã Vị Non Sông · Launch Marketing Deck
                  </h2>
                  <p className="text-[13.5px] font-medium text-[#5D6556]">
                    Cover + 11-Chapter Strategic Roadmap ({DECK_SLIDES.length} Slides) · Press Esc to return · Arrow keys to navigate
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={!isCurrentPptxExportable || exportingMode !== null}
                  onClick={() => void handleExport('current')}
                  title={
                    isCurrentPptxExportable
                      ? `Export editable PowerPoint for Slide ${currentCode}`
                      : activeSlide?.slideIndex === 18
                        ? 'Slide 09 is an interactive motion film; export Slides 00–08 to .pptx'
                        : activeSlide?.slideIndex === 19
                          ? 'Slide 10 is the closing Thank You curtain; export Slides 00–08 to .pptx'
                          : 'Slide 11 is the references bibliography; export Slides 00–08 to .pptx'
                  }
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[13px] font-extrabold whitespace-nowrap transition-colors ${
                    !isCurrentPptxExportable
                      ? 'cursor-not-allowed border-[#D9D2C4] bg-[#E4D8C0]/40 text-[#8C8476]'
                      : exportingMode === 'current'
                        ? 'border-[#3C7424] bg-[#FCF8D0] text-[#3C7424]'
                        : 'border-[#3C7424]/60 bg-white text-[#1F2419] hover:bg-[#FCF8D0] hover:border-[#3C7424]'
                  }`}
                >
                  {exportingMode === 'current' ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#3C7424]" />
                  ) : (
                    <FileDown className="h-4 w-4 text-[#3C7424]" />
                  )}
                  <span>
                    {exportingMode === 'current'
                      ? 'Exporting…'
                      : `Export Slide ${currentCode} (.pptx)`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={exportingMode !== null}
                  onClick={() => void handleExport('all')}
                  title={`Export all ${readyPptxCount} visual slides (00–08) into one editable .pptx deck`}
                  className={`inline-flex items-center gap-2 rounded-lg border border-[#3C7424] px-3.5 py-2 text-[13px] font-extrabold whitespace-nowrap transition-colors ${
                    exportingMode !== null
                      ? 'bg-[#5E9C4F]/80 text-[#FCF8D0]'
                      : 'bg-[#3C7424] text-[#FCF8D0] hover:bg-[#2F5D1C]'
                  }`}
                >
                  {exportingMode === 'all' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Layers className="h-4 w-4" />
                  )}
                  <span>
                    {exportingMode === 'all'
                      ? 'Exporting Deck…'
                      : `Export Slides 00–08 (${readyPptxCount})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close overview"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9D2C4] bg-white text-[#1F2419] hover:bg-[#E4D8C0] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {exportError && (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-[#B4432C]/45 bg-[#FBF5F2] px-4 py-2.5 text-[13px] font-bold text-[#B4432C]"
              >
                {exportError}
              </div>
            )}

            {/* Grid of Individual Slides across all 8 Chapters */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {DECK_SLIDES.map((slide) => {
                const isActive = slide.slideIndex === activeSlideIndex;
                const isReady = slide.status === 'ready';
                const labelCode =
                  slide.subSlideCount > 1
                    ? `${slide.sectionCode}.${slide.subSlideIndex}`
                    : slide.sectionCode;

                return (
                  <button
                    key={slide.slideIndex}
                    type="button"
                    onClick={() => {
                      onSelectSlide(slide.slideIndex);
                      onClose();
                    }}
                    className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 min-h-[104px] ${
                      isActive
                        ? 'bg-[#5E9C4F] border-[#3C7424] text-[#FCF8D0] shadow-md'
                        : isReady
                          ? 'bg-white border-[#3C7424]/40 text-[#1F2419] hover:border-[#3C7424] hover:bg-[#FCF8D0]/45'
                          : 'bg-[#E4D8C0]/45 border-[#D9D2C4] text-[#5D6556] hover:bg-[#E4D8C0]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`font-condensed text-2xl tabular-nums ${
                          isActive
                            ? 'text-[#FCF8D0]'
                            : isReady
                              ? 'text-[#3C7424]'
                              : 'text-[#8C8476]'
                        }`}
                      >
                        {labelCode}
                      </span>
                      {isReady ? (
                        <ArrowUpRight
                          className={`h-4 w-4 ${
                            isActive ? 'text-[#FCF8D0]' : 'text-[#3C7424]'
                          }`}
                        />
                      ) : (
                        <Clock className="h-4 w-4 text-[#8C8476]" />
                      )}
                    </div>

                    <div className="mt-2">
                      <div
                        className={`text-[14.5px] font-extrabold leading-snug ${
                          isActive ? 'text-white' : 'text-[#1F2419]'
                        }`}
                      >
                        {slide.title}
                      </div>
                      <div
                        className={`mt-1 text-[12px] font-medium leading-snug ${
                          isActive ? 'text-[#FCF8D0]/90' : 'text-[#5D6556]'
                        }`}
                      >
                        {isReady ? slide.subtitle : `Upcoming · ${slide.subtitle}`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
