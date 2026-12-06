import { ArrowLeft } from 'lucide-react';
import { DECK_SECTIONS, DECK_SLIDES, DeckSlide } from '../data/deckData';

interface UpcomingSlideViewProps {
  slide: DeckSlide;
  onReturnToLatestReady: () => void;
  onOpenOverview: () => void;
}

export function UpcomingSlideView({
  slide,
  onReturnToLatestReady,
  onOpenOverview,
}: UpcomingSlideViewProps) {
  const section = DECK_SECTIONS.find((s) => s.id === slide.sectionId);
  const readySlides = DECK_SLIDES.filter((s) => s.status === 'ready');
  const latestReady = readySlides[readySlides.length - 1];
  const latestCode = latestReady
    ? latestReady.subSlideCount > 1
      ? `${latestReady.sectionCode}.${latestReady.subSlideIndex}`
      : latestReady.sectionCode
    : '01';

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-4">
      {/* Consistent Brand Header with Original Kem Tràng Tiền Logo */}
      <header className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src="/assets/aistudio/logo-white_d688393c.png"
            alt="Kem Tràng Tiền Since 1958"
            referrerPolicy="no-referrer"
            className="h-12 w-auto object-contain"
          />
          <div className="h-9 w-px bg-[#FCF8D0]/30" />
          <div className="flex flex-col text-[12px] font-extrabold leading-[1.15] tracking-wide text-white">
            <span className="text-[#FCF8D0] tabular-nums">{slide.sectionCode}</span>
            <span>{section?.shortTitle ?? slide.title}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenOverview}
          className="rounded-lg bg-[#FCF8D0] px-4 py-2 text-[13.5px] font-extrabold text-[#1F2419] hover:bg-white transition-colors"
        >
          Slide {slide.slideIndex + 1} · Overview
        </button>
      </header>

      {/* Center Stage Card */}
      <div className="flex flex-1 items-center justify-center">
        <div className="max-w-xl w-full rounded-2xl bg-[#F7F3EE] border-2 border-[#3C7424] p-8 text-center kt-card-shadow">
          <img
            src="/assets/aistudio/logo-green_2cd60355.png"
            alt="Kem Tràng Tiền Since 1958"
            referrerPolicy="no-referrer"
            className="mx-auto h-16 w-auto object-contain mb-4"
          />
          <p className="font-condensed text-3xl text-[#3C7424] tracking-wide">
            CHAPTER {slide.sectionCode}
            {slide.subSlideCount > 1
              ? ` · SLIDE ${slide.subSlideIndex} OF ${slide.subSlideCount}`
              : ''}
          </p>
          <h2 className="mt-1 font-display text-2xl font-black uppercase text-[#1F2419]">
            {slide.title}
          </h2>
          <p className="mt-2 text-[15px] font-medium text-[#5D6556]">
            {slide.subtitle}. Ready to be designed and verified next.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReturnToLatestReady}
              className="inline-flex items-center gap-2 rounded-lg bg-[#3C7424] px-5 py-2.5 text-[14px] font-bold text-[#FCF8D0] hover:bg-[#2F5C1C] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Slide {latestCode}: {latestReady?.title ?? 'Latest Ready Slide'}
            </button>
          </div>
        </div>
      </div>

      <div className="h-2" />
    </div>
  );
}
