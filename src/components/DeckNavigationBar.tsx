import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2 } from 'lucide-react';
import { DECK_SECTIONS, DECK_SLIDES } from '../data/deckData';

interface DeckNavigationBarProps {
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onOpenOverview: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function DeckNavigationBar({
  activeSlideIndex,
  onSelectSlide,
  onPrev,
  onNext,
  onOpenOverview,
  isFullscreen,
  onToggleFullscreen,
}: DeckNavigationBarProps) {
  const canPrev = activeSlideIndex > 0;
  const canNext = activeSlideIndex < DECK_SLIDES.length - 1;
  const activeSlide = DECK_SLIDES[activeSlideIndex];

  return (
    <nav
      aria-label="Presentation Chapters"
      className="relative z-20 flex items-center justify-between gap-2 bg-[#1F2419] border-t-2 border-[#3C7424] px-3 py-1.5 text-[#F7F3EE]"
    >
      {/* Left Prev Button */}
      <button
        type="button"
        onClick={(e) => {
          e.currentTarget.blur();
          if (onPrev) {
            onPrev();
          } else if (canPrev) {
            onSelectSlide(activeSlideIndex - 1);
          }
        }}
        disabled={!canPrev}
        aria-label="Previous step or slide"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#5D6556]/60 bg-[#2B3223] text-[#FCF8D0] transition-colors duration-150 hover:bg-[#3C7424] disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* 10-Tab Chapter Roadmap (01 Market Overview through 10 References) */}
      <div className="flex flex-1 items-center justify-between gap-1 overflow-x-auto no-scrollbar px-1">
        {DECK_SECTIONS.filter((section) => section.id !== 0).map((section) => {
          const sectionSlides = DECK_SLIDES.filter(
            (s) => s.sectionId === section.id
          );
          const firstSlideIdx = sectionSlides[0]?.slideIndex ?? 0;
          const isActive = activeSlide?.sectionId === section.id;
          const isReady = section.status === 'ready';
          const hasMultiSlides = sectionSlides.length > 1;

          return (
            <button
              key={section.id}
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                if (hasMultiSlides && isActive) {
                  const currentPos = sectionSlides.findIndex(
                    (s) => s.slideIndex === activeSlideIndex
                  );
                  const nextPos = (currentPos + 1) % sectionSlides.length;
                  onSelectSlide(sectionSlides[nextPos].slideIndex);
                } else {
                  onSelectSlide(firstSlideIdx);
                }
              }}
              className={`group flex flex-1 min-w-fit items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[clamp(11px,0.78vw,14px)] font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#FCF8D0] ${
                isActive
                  ? 'bg-[#FCF8D0] text-[#1F2419] shadow-sm'
                  : isReady
                    ? 'text-[#FCF8D0] hover:bg-[#3C7424]/70'
                    : 'text-[#B0A494] hover:bg-[#2B3223] hover:text-[#F7F3EE]'
              }`}
              title={`${section.code}. ${section.title}${
                hasMultiSlides
                  ? ` (${activeSlide?.sectionId === section.id ? `${activeSlide.subSlideIndex}/${sectionSlides.length}` : `${sectionSlides.length} slides`})`
                  : isReady
                    ? ''
                    : ' (Upcoming)'
              }`}
            >
              <span
                className={`tabular-nums font-extrabold ${
                  isActive
                    ? 'text-[#3C7424]'
                    : isReady
                      ? 'text-[#92A43A]'
                      : 'text-[#8C8476]'
                }`}
              >
                {section.code}
              </span>
              <span>{section.shortTitle}</span>

              {/* Sub-slide dots for multi-slide Chapter 02 */}
              {hasMultiSlides && (
                <span
                  className="ml-0.5 inline-flex items-center gap-1"
                  aria-label={`Slide ${
                    isActive ? activeSlide.subSlideIndex : 1
                  } of ${sectionSlides.length}`}
                >
                  {sectionSlides.map((sub) => {
                    const isSubActive = activeSlideIndex === sub.slideIndex;
                    return (
                      <span
                        key={sub.slideIndex}
                        className={`h-1.5 w-1.5 rounded-full transition-transform ${
                          isSubActive
                            ? isActive
                              ? 'scale-125 bg-[#3C7424]'
                              : 'bg-[#FCF8D0]'
                            : isActive
                              ? 'bg-[#5D6556]/45'
                              : 'bg-[#FCF8D0]/35'
                        }`}
                      />
                    );
                  })}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Right Overview, Fullscreen + Next Controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            onOpenOverview();
          }}
          aria-label="Open slide overview"
          className="flex h-9 items-center gap-1.5 rounded-md border border-[#5D6556]/60 bg-[#2B3223] px-2.5 text-[12.5px] font-bold text-[#FCF8D0] whitespace-nowrap transition-colors duration-150 hover:bg-[#3C7424] focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Slides</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            onToggleFullscreen();
          }}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#5D6556]/60 bg-[#2B3223] text-[#FCF8D0] transition-colors duration-150 hover:bg-[#3C7424] focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            if (onNext) {
              onNext();
            } else if (canNext) {
              onSelectSlide(activeSlideIndex + 1);
            }
          }}
          disabled={!canNext}
          aria-label="Next step or slide"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#5D6556]/60 bg-[#2B3223] text-[#FCF8D0] transition-colors duration-150 hover:bg-[#3C7424] disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#FCF8D0]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
