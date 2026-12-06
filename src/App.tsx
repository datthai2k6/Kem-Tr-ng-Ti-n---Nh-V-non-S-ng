import { useEffect, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DECK_SLIDES,
  SLIDE_4_COMPETITIVE_DATA,
  SLIDE_7_DATA,
  SLIDE_8_DATA,
  type SegmentId,
} from './data/deckData';
import { HanoiSketchBackdrop } from './components/HanoiSketchBackdrop';
import { DeckNavigationBar } from './components/DeckNavigationBar';
import { SlideOverviewDrawer } from './components/SlideOverviewDrawer';
import { UpcomingSlideView } from './components/UpcomingSlideView';
import { Slide0Cover } from './components/slides/Slide0Cover';
import { Slide1MarketOverview } from './components/slides/Slide1MarketOverview';
import { Slide2BrandOverview } from './components/slides/Slide2BrandOverview';
import { Slide3BrandIssues } from './components/slides/Slide3BrandIssues';
import { Slide4CompetitiveLandscape } from './components/slides/Slide4CompetitiveLandscape';
import { Slide5PositioningMap } from './components/slides/Slide5PositioningMap';
import { Slide6SwotAnalysis } from './components/slides/Slide6SwotAnalysis';
import { Slide7ProductConcept } from './components/slides/Slide7ProductConcept';
import { Slide8ConsumerValuePackaging } from './components/slides/Slide8ConsumerValuePackaging';
import { Slide9SegmentationTargeting } from './components/slides/Slide9SegmentationTargeting';
import { Slide10TargetPersona } from './components/slides/Slide10TargetPersona';
import { Slide11BrandPositioning } from './components/slides/Slide11BrandPositioning';
import { Slide12StrategicApproach } from './components/slides/Slide12StrategicApproach';
import { Slide13ImcOverview } from './components/slides/Slide13ImcOverview';
import { Slide14ImcPhase1 } from './components/slides/Slide14ImcPhase1';
import { Slide15ImcPhase2 } from './components/slides/Slide15ImcPhase2';
import { Slide16ImcPhase3 } from './components/slides/Slide16ImcPhase3';
import { Slide17BudgetAllocation } from './components/slides/Slide17BudgetAllocation';
import { Slide19ThankYou } from './components/slides/Slide19ThankYou';
import { Slide19References } from './components/slides/Slide19References';
import { ExecutiveSummaryFilmPlayer } from './components/film/ExecutiveSummaryFilmPlayer';

const EASE = [0.22, 1, 0.36, 1] as const;
const COVER_SLIDE_INDEX = 0;
const COMPETITIVE_SLIDE_INDEX = 4;
const TOTAL_COMPETITIVE_ROWS = SLIDE_4_COMPETITIVE_DATA.rows.length;
const PRODUCT_CONCEPT_SLIDE_INDEX = 7;
const TOTAL_SLIDE7_CARDS = SLIDE_7_DATA.flavors.length + 1;
const CONSUMER_VALUE_SLIDE_INDEX = 8;
const TOTAL_SLIDE8_CARDS = SLIDE_8_DATA.packagingCards.length;
const POSITIONING_SLIDE_INDEX = 11;
const STRATEGIC_APPROACH_SLIDE_INDEX = 12;
const IMC_PHASE1_SLIDE_INDEX = 14;
const IMC_PHASE2_SLIDE_INDEX = 15;
const IMC_PHASE3_SLIDE_INDEX = 16;
const BUDGET_SLIDE_INDEX = 17;

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedSegment, setSelectedSegment] = useState<SegmentId>('impulse');
  const [competitiveRowIndex, setCompetitiveRowIndex] = useState(0);
  const [isCompetitiveFocusMode, setIsCompetitiveFocusMode] = useState(false);
  const [slide7CardIndex, setSlide7CardIndex] = useState(0);
  const [slide8CardIndex, setSlide8CardIndex] = useState(0);
  const [slide8ObjectivesFlipped, setSlide8ObjectivesFlipped] = useState(false);
  const [slide11Flipped, setSlide11Flipped] = useState(false);
  const [slide12FlipMask, setSlide12FlipMask] = useState<
    [boolean, boolean, boolean, boolean]
  >([false, false, false, false]);
  const [slide12GtbFlipped, setSlide12GtbFlipped] = useState(false);
  const [slide14FlipMask, setSlide14FlipMask] = useState<
    [boolean, boolean, boolean, boolean]
  >([false, false, false, false]);
  const [slide15FlipMask, setSlide15FlipMask] = useState<
    [boolean, boolean, boolean, boolean, boolean]
  >([false, false, false, false, false]);
  const [slide16FlipMask, setSlide16FlipMask] = useState<
    [boolean, boolean, boolean, boolean]
  >([false, false, false, false]);
  const [selectedBudgetRowId, setSelectedBudgetRowId] = useState<string | null>(
    null
  );
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [hideSlide09Chrome, setHideSlide09Chrome] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const deckRootRef = useRef<HTMLDivElement>(null);

  const resetSlideSubStates = useCallback((slideIdx: number) => {
    if (slideIdx === COMPETITIVE_SLIDE_INDEX) {
      setCompetitiveRowIndex(0);
    }
    if (slideIdx === PRODUCT_CONCEPT_SLIDE_INDEX) {
      setSlide7CardIndex(0);
    }
    if (slideIdx === CONSUMER_VALUE_SLIDE_INDEX) {
      setSlide8CardIndex(0);
      setSlide8ObjectivesFlipped(false);
    }
    if (slideIdx === POSITIONING_SLIDE_INDEX) {
      setSlide11Flipped(false);
    }
    if (slideIdx === STRATEGIC_APPROACH_SLIDE_INDEX) {
      setSlide12FlipMask([false, false, false, false]);
      setSlide12GtbFlipped(false);
    }
    if (slideIdx === IMC_PHASE1_SLIDE_INDEX) {
      setSlide14FlipMask([false, false, false, false]);
    }
    if (slideIdx === IMC_PHASE2_SLIDE_INDEX) {
      setSlide15FlipMask([false, false, false, false, false]);
    }
    if (slideIdx === IMC_PHASE3_SLIDE_INDEX) {
      setSlide16FlipMask([false, false, false, false]);
    }
    if (slideIdx === BUDGET_SLIDE_INDEX) {
      setSelectedBudgetRowId(null);
    }
  }, []);

  const handleSelectSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < DECK_SLIDES.length) {
        setActiveSlideIndex(index);
        if (index !== 18) {
          setHideSlide09Chrome(false);
        }
        resetSlideSubStates(index);
      }
    },
    [resetSlideSubStates]
  );

  const handleToggleSlide12Row = useCallback((rowIndex: 0 | 1 | 2 | 3) => {
    setSlide12FlipMask((prev) => {
      const next: [boolean, boolean, boolean, boolean] = [...prev];
      next[rowIndex] = !next[rowIndex];
      if (next.every(Boolean)) {
        setSlide12GtbFlipped(true);
      }
      return next;
    });
  }, []);

  const handleToggleSlide14Card = useCallback((slotIndex: 0 | 1 | 2 | 3) => {
    setSlide14FlipMask((prev) => {
      const next: [boolean, boolean, boolean, boolean] = [...prev];
      next[slotIndex] = !next[slotIndex];
      return next;
    });
  }, []);

  const handleToggleSlide15Card = useCallback((slotIndex: 0 | 1 | 2 | 3 | 4) => {
    setSlide15FlipMask((prev) => {
      const next: [boolean, boolean, boolean, boolean, boolean] = [...prev];
      next[slotIndex] = !next[slotIndex];
      return next;
    });
  }, []);

  const handleToggleSlide16Card = useCallback((slotIndex: 0 | 1 | 2 | 3) => {
    setSlide16FlipMask((prev) => {
      const next: [boolean, boolean, boolean, boolean] = [...prev];
      next[slotIndex] = !next[slotIndex];
      return next;
    });
  }, []);

  const handleStepForward = useCallback(() => {
    if (activeSlideIndex === COMPETITIVE_SLIDE_INDEX && isCompetitiveFocusMode) {
      if (competitiveRowIndex < TOTAL_COMPETITIVE_ROWS - 1) {
        setCompetitiveRowIndex((prev) => prev + 1);
        return;
      }
    }
    if (activeSlideIndex === PRODUCT_CONCEPT_SLIDE_INDEX) {
      if (slide7CardIndex < TOTAL_SLIDE7_CARDS - 1) {
        setSlide7CardIndex((prev) => prev + 1);
        return;
      }
    }
    if (activeSlideIndex === CONSUMER_VALUE_SLIDE_INDEX) {
      if (!slide8ObjectivesFlipped) {
        if (slide8CardIndex < TOTAL_SLIDE8_CARDS - 1) {
          setSlide8CardIndex((prev) => prev + 1);
          return;
        }
        setSlide8ObjectivesFlipped(true);
        return;
      }
    }
    if (activeSlideIndex === POSITIONING_SLIDE_INDEX) {
      if (!slide11Flipped) {
        setSlide11Flipped(true);
        return;
      }
    }
    if (activeSlideIndex === STRATEGIC_APPROACH_SLIDE_INDEX) {
      const nextUnflipped = slide12FlipMask.findIndex((flipped) => !flipped);
      if (nextUnflipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide12FlipMask,
        ];
        nextMask[nextUnflipped] = true;
        setSlide12FlipMask(nextMask);
        if (nextMask.every(Boolean)) {
          setSlide12GtbFlipped(true);
        }
        return;
      }
      if (!slide12GtbFlipped) {
        setSlide12GtbFlipped(true);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE1_SLIDE_INDEX) {
      const nextUnflipped = slide14FlipMask.findIndex((flipped) => !flipped);
      if (nextUnflipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide14FlipMask,
        ];
        nextMask[nextUnflipped] = true;
        setSlide14FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE2_SLIDE_INDEX) {
      const nextUnflipped = slide15FlipMask.findIndex((flipped) => !flipped);
      if (nextUnflipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean, boolean] = [
          ...slide15FlipMask,
        ];
        nextMask[nextUnflipped] = true;
        setSlide15FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE3_SLIDE_INDEX) {
      const nextUnflipped = slide16FlipMask.findIndex((flipped) => !flipped);
      if (nextUnflipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide16FlipMask,
        ];
        nextMask[nextUnflipped] = true;
        setSlide16FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex < DECK_SLIDES.length - 1) {
      const nextSlide = activeSlideIndex + 1;
      setActiveSlideIndex(nextSlide);
      resetSlideSubStates(nextSlide);
    }
  }, [
    activeSlideIndex,
    competitiveRowIndex,
    isCompetitiveFocusMode,
    slide7CardIndex,
    slide8CardIndex,
    slide8ObjectivesFlipped,
    slide11Flipped,
    slide12FlipMask,
    slide12GtbFlipped,
    slide14FlipMask,
    slide15FlipMask,
    slide16FlipMask,
    resetSlideSubStates,
  ]);

  const handleStepBackward = useCallback(() => {
    if (activeSlideIndex === COMPETITIVE_SLIDE_INDEX && isCompetitiveFocusMode) {
      if (competitiveRowIndex > 0) {
        setCompetitiveRowIndex((prev) => prev - 1);
        return;
      }
    }
    if (activeSlideIndex === PRODUCT_CONCEPT_SLIDE_INDEX) {
      if (slide7CardIndex > 0) {
        setSlide7CardIndex((prev) => prev - 1);
        return;
      }
    }
    if (activeSlideIndex === CONSUMER_VALUE_SLIDE_INDEX) {
      if (slide8ObjectivesFlipped) {
        setSlide8ObjectivesFlipped(false);
        return;
      }
      if (slide8CardIndex > 0) {
        setSlide8CardIndex((prev) => prev - 1);
        return;
      }
    }
    if (activeSlideIndex === POSITIONING_SLIDE_INDEX) {
      if (slide11Flipped) {
        setSlide11Flipped(false);
        return;
      }
    }
    if (activeSlideIndex === STRATEGIC_APPROACH_SLIDE_INDEX) {
      let lastFlipped = -1;
      for (let i = slide12FlipMask.length - 1; i >= 0; i -= 1) {
        if (slide12FlipMask[i]) {
          lastFlipped = i;
          break;
        }
      }
      if (lastFlipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide12FlipMask,
        ];
        if (slide12GtbFlipped && lastFlipped === 3) {
          setSlide12GtbFlipped(false);
        }
        nextMask[lastFlipped] = false;
        setSlide12FlipMask(nextMask);
        return;
      }
      if (slide12GtbFlipped) {
        setSlide12GtbFlipped(false);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE1_SLIDE_INDEX) {
      let lastFlipped = -1;
      for (let i = slide14FlipMask.length - 1; i >= 0; i -= 1) {
        if (slide14FlipMask[i]) {
          lastFlipped = i;
          break;
        }
      }
      if (lastFlipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide14FlipMask,
        ];
        nextMask[lastFlipped] = false;
        setSlide14FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE2_SLIDE_INDEX) {
      let lastFlipped = -1;
      for (let i = slide15FlipMask.length - 1; i >= 0; i -= 1) {
        if (slide15FlipMask[i]) {
          lastFlipped = i;
          break;
        }
      }
      if (lastFlipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean, boolean] = [
          ...slide15FlipMask,
        ];
        nextMask[lastFlipped] = false;
        setSlide15FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex === IMC_PHASE3_SLIDE_INDEX) {
      let lastFlipped = -1;
      for (let i = slide16FlipMask.length - 1; i >= 0; i -= 1) {
        if (slide16FlipMask[i]) {
          lastFlipped = i;
          break;
        }
      }
      if (lastFlipped !== -1) {
        const nextMask: [boolean, boolean, boolean, boolean] = [
          ...slide16FlipMask,
        ];
        nextMask[lastFlipped] = false;
        setSlide16FlipMask(nextMask);
        return;
      }
    }
    if (activeSlideIndex > 0) {
      const prevSlide = activeSlideIndex - 1;
      setActiveSlideIndex(prevSlide);
      if (prevSlide === COMPETITIVE_SLIDE_INDEX && isCompetitiveFocusMode) {
        setCompetitiveRowIndex(TOTAL_COMPETITIVE_ROWS - 1);
      }
      if (prevSlide === PRODUCT_CONCEPT_SLIDE_INDEX) {
        setSlide7CardIndex(TOTAL_SLIDE7_CARDS - 1);
      }
      if (prevSlide === CONSUMER_VALUE_SLIDE_INDEX) {
        setSlide8CardIndex(TOTAL_SLIDE8_CARDS - 1);
        setSlide8ObjectivesFlipped(true);
      }
      if (prevSlide === POSITIONING_SLIDE_INDEX) {
        setSlide11Flipped(true);
      }
      if (prevSlide === STRATEGIC_APPROACH_SLIDE_INDEX) {
        setSlide12FlipMask([true, true, true, true]);
        setSlide12GtbFlipped(true);
      }
      if (prevSlide === IMC_PHASE1_SLIDE_INDEX) {
        setSlide14FlipMask([true, true, true, true]);
      }
      if (prevSlide === IMC_PHASE2_SLIDE_INDEX) {
        setSlide15FlipMask([true, true, true, true, true]);
      }
      if (prevSlide === IMC_PHASE3_SLIDE_INDEX) {
        setSlide16FlipMask([true, true, true, true]);
      }
    }
  }, [
    activeSlideIndex,
    competitiveRowIndex,
    isCompetitiveFocusMode,
    slide7CardIndex,
    slide8CardIndex,
    slide8ObjectivesFlipped,
    slide11Flipped,
    slide12FlipMask,
    slide12GtbFlipped,
    slide14FlipMask,
    slide15FlipMask,
    slide16FlipMask,
  ]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const target = deckRootRef.current ?? document.documentElement;
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore if embedded preview iframe blocks fullscreen API
    }
  }, []);

  useEffect(() => {
    window.focus();
    deckRootRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      window.focus();
      deckRootRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      window.focus();
      const target = event.target as HTMLElement | null;
      if (
        !target?.closest(
          'button, a, input, textarea, select, [role="button"], [role="dialog"]'
        )
      ) {
        deckRootRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;

      if (event.key === 'Escape') {
        if (hideSlide09Chrome && activeSlideIndex === 18) {
          return;
        }
        if (selectedBudgetRowId !== null) {
          setSelectedBudgetRowId(null);
          return;
        }
        setIsOverviewOpen(false);
        return;
      }

      if (isOverviewOpen || selectedBudgetRowId !== null) return;

      const target = event.target as HTMLElement | null;
      const isTextInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);
      if (isTextInput) return;

      const isInteractiveElement = Boolean(
        target?.closest('button, a, [role="button"]')
      );

      // Standard hardware presenter clicker + keyboard forward keys
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageDown' ||
        event.code === 'PageDown' ||
        event.key === 'n' ||
        event.key === 'N' ||
        ((event.key === ' ' || event.key === 'Enter') && !isInteractiveElement)
      ) {
        event.preventDefault();
        event.stopPropagation();
        handleStepForward();
      } else if (
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageUp' ||
        event.code === 'PageUp' ||
        event.key === 'Backspace' ||
        event.key === 'p' ||
        event.key === 'P'
      ) {
        event.preventDefault();
        event.stopPropagation();
        handleStepBackward();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        void handleToggleFullscreen();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [
    activeSlideIndex,
    hideSlide09Chrome,
    isOverviewOpen,
    selectedBudgetRowId,
    handleStepForward,
    handleStepBackward,
    handleToggleFullscreen,
  ]);

  const activeSlide = DECK_SLIDES[activeSlideIndex];

  return (
    <div
      ref={deckRootRef}
      tabIndex={-1}
      className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#5E9C4F] text-[#1F2419] outline-none"
    >
      {/* Subtle Hanoi Architectural Line Texture on Brand Green */}
      <HanoiSketchBackdrop />

      {/* Main Presentation Stage */}
      <main className="relative z-10 flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.slideIndex}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="h-full w-full"
          >
            {activeSlide.slideIndex === 0 ? (
              <Slide0Cover onStart={() => handleSelectSlide(1)} />
            ) : activeSlide.slideIndex === 1 ? (
              <Slide1MarketOverview
                selectedSegment={selectedSegment}
                onSelectSegment={setSelectedSegment}
              />
            ) : activeSlide.slideIndex === 2 ? (
              <Slide2BrandOverview />
            ) : activeSlide.slideIndex === 3 ? (
              <Slide3BrandIssues />
            ) : activeSlide.slideIndex === 4 ? (
              <Slide4CompetitiveLandscape
                activeRowIndex={competitiveRowIndex}
                isFocusMode={isCompetitiveFocusMode}
                onSelectRow={setCompetitiveRowIndex}
                onToggleFocusMode={() =>
                  setIsCompetitiveFocusMode((prev) => !prev)
                }
              />
            ) : activeSlide.slideIndex === 5 ? (
              <Slide5PositioningMap />
            ) : activeSlide.slideIndex === 6 ? (
              <Slide6SwotAnalysis />
            ) : activeSlide.slideIndex === 7 ? (
              <Slide7ProductConcept
                activeCardIndex={slide7CardIndex}
                onNextCard={() => setSlide7CardIndex((prev) => (prev + 1) % 5)}
              />
            ) : activeSlide.slideIndex === 8 ? (
              <Slide8ConsumerValuePackaging
                activeCardIndex={slide8CardIndex}
                isPortfolioFlipped={slide8ObjectivesFlipped}
                onNextCard={() => {
                  if (!slide8ObjectivesFlipped) {
                    if (slide8CardIndex < TOTAL_SLIDE8_CARDS - 1) {
                      setSlide8CardIndex((prev) => prev + 1);
                    } else {
                      setSlide8ObjectivesFlipped(true);
                    }
                  } else {
                    setSlide8ObjectivesFlipped(false);
                    setSlide8CardIndex(0);
                  }
                }}
                onTogglePortfolioFlip={() =>
                  setSlide8ObjectivesFlipped((prev) => !prev)
                }
              />
            ) : activeSlide.slideIndex === 9 ? (
              <Slide9SegmentationTargeting />
            ) : activeSlide.slideIndex === 10 ? (
              <Slide10TargetPersona />
            ) : activeSlide.slideIndex === 11 ? (
              <Slide11BrandPositioning
                isFlipped={slide11Flipped}
                onToggleFlip={() => setSlide11Flipped((prev) => !prev)}
              />
            ) : activeSlide.slideIndex === 12 ? (
              <Slide12StrategicApproach
                flippedRows={slide12FlipMask}
                isGtbFlipped={slide12GtbFlipped}
                onToggleRow={handleToggleSlide12Row}
                onToggleGtb={() => setSlide12GtbFlipped((prev) => !prev)}
                onFlipAll={() => {
                  setSlide12FlipMask([true, true, true, true]);
                  setSlide12GtbFlipped(true);
                }}
                onResetAll={() => {
                  setSlide12FlipMask([false, false, false, false]);
                  setSlide12GtbFlipped(false);
                }}
              />
            ) : activeSlide.slideIndex === 13 ? (
              <Slide13ImcOverview />
            ) : activeSlide.slideIndex === 14 ? (
              <Slide14ImcPhase1
                flippedCards={slide14FlipMask}
                onToggleCard={handleToggleSlide14Card}
                onFlipAll={() => setSlide14FlipMask([true, true, true, true])}
                onResetAll={() =>
                  setSlide14FlipMask([false, false, false, false])
                }
              />
            ) : activeSlide.slideIndex === 15 ? (
              <Slide15ImcPhase2
                flippedCards={slide15FlipMask}
                onToggleCard={handleToggleSlide15Card}
                onFlipAll={() =>
                  setSlide15FlipMask([true, true, true, true, true])
                }
                onResetAll={() =>
                  setSlide15FlipMask([false, false, false, false, false])
                }
              />
            ) : activeSlide.slideIndex === 16 ? (
              <Slide16ImcPhase3
                flippedCards={slide16FlipMask}
                onToggleCard={handleToggleSlide16Card}
                onFlipAll={() => setSlide16FlipMask([true, true, true, true])}
                onResetAll={() =>
                  setSlide16FlipMask([false, false, false, false])
                }
              />
            ) : activeSlide.slideIndex === 17 ? (
              <Slide17BudgetAllocation
                selectedRowId={selectedBudgetRowId}
                onSelectRow={setSelectedBudgetRowId}
              />
            ) : activeSlide.slideIndex === 18 ? (
              <ExecutiveSummaryFilmPlayer
                onNextSlide={() => handleSelectSlide(19)}
                onHideChromeChange={setHideSlide09Chrome}
              />
            ) : activeSlide.slideIndex === 19 ? (
              <Slide19ThankYou
                onReplayFilm={() => handleSelectSlide(18)}
                onViewReferences={() => handleSelectSlide(20)}
              />
            ) : activeSlide.slideIndex === 20 ? (
              <Slide19References />
            ) : (
              <UpcomingSlideView
                slide={activeSlide}
                onReturnToLatestReady={() => handleSelectSlide(18)}
                onOpenOverview={() => setIsOverviewOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Chapter Roadmap Bar (hidden on Cover Slide 00 and during Slide 09 Hide Controls) */}
      {activeSlide.slideIndex !== COVER_SLIDE_INDEX &&
        !(activeSlide.slideIndex === 18 && hideSlide09Chrome) && (
          <DeckNavigationBar
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={handleSelectSlide}
            onPrev={handleStepBackward}
            onNext={handleStepForward}
            onOpenOverview={() => setIsOverviewOpen(true)}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
          />
        )}

      {/* Slide-Grid Overview Drawer */}
      <SlideOverviewDrawer
        isOpen={isOverviewOpen}
        activeSlideIndex={activeSlideIndex}
        exportViewState={{
          selectedSegment,
          competitiveRowIndex,
          isCompetitiveFocusMode,
          slide7CardIndex,
          slide8CardIndex,
        }}
        onSelectSlide={handleSelectSlide}
        onClose={() => setIsOverviewOpen(false)}
      />
    </div>
  );
}
