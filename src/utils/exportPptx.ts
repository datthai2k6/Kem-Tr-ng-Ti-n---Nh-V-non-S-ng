import PptxGenJS from 'pptxgenjs';
import { DECK_SLIDES } from '../data/deckData';
import type { ExportPptxViewState } from './pptxShared';
import {
  buildSlide0Cover,
  buildSlide1MarketOverview,
  buildSlide2BrandOverview,
  buildSlide3BrandIssues,
} from './pptxSlides1To3';
import {
  buildSlide4CompetitiveLandscape,
  buildSlide5PositioningMap,
  buildSlide6SwotAnalysis,
} from './pptxSlides4To6';
import {
  buildSlide7ProductConcept,
  buildSlide8ConsumerValuePackaging,
} from './pptxSlides7To8';
import {
  buildSlide9SegmentationTargeting,
  buildSlide10TargetPersona,
  buildSlide11BrandPositioning,
  buildSlide12StrategicApproach,
  buildSlide13ImcOverview,
  buildSlide14ImcPhase1,
  buildSlide15ImcPhase2,
  buildSlide16ImcPhase3,
  buildSlide17BudgetAllocation,
} from './pptxSlides9Plus';

export type PptxExportMode = 'current' | 'all';

function getSlideLabelCode(slideIndex: number): string {
  const slide = DECK_SLIDES[slideIndex];
  if (!slide) return `0${slideIndex + 1}`;
  return slide.subSlideCount > 1
    ? `${slide.sectionCode}.${slide.subSlideIndex}`
    : slide.sectionCode;
}

export async function exportSlidesToPptx(
  mode: PptxExportMode,
  activeSlideIndex: number,
  viewState: ExportPptxViewState
): Promise<string> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Kem Tràng Tiền Strategy Deck';
  pptx.company = 'Kem Tràng Tiền Since 1958';
  pptx.subject = 'Nhã Vị Non Sông · Launch Marketing Deck';
  pptx.title = 'Kem Tràng Tiền · Nhã Vị Non Sông Marketing Deck';
  pptx.theme = {
    headFontFace: 'Montserrat',
    bodyFontFace: 'Montserrat',
  };

  if (mode === 'current') {
    const slideMeta = DECK_SLIDES[activeSlideIndex];
    if (!slideMeta || slideMeta.status !== 'ready') {
      throw new Error(
        'The current slide is still upcoming. Select a ready slide or export all ready slides.'
      );
    }

    switch (activeSlideIndex) {
      case 0:
        await buildSlide0Cover(pptx);
        break;
      case 1:
        await buildSlide1MarketOverview(pptx, viewState.selectedSegment);
        break;
      case 2:
        await buildSlide2BrandOverview(pptx);
        break;
      case 3:
        await buildSlide3BrandIssues(pptx);
        break;
      case 4:
        await buildSlide4CompetitiveLandscape(pptx, {
          activeRowIndex: viewState.competitiveRowIndex,
          isFocusMode: viewState.isCompetitiveFocusMode,
        });
        break;
      case 5:
        await buildSlide5PositioningMap(pptx);
        break;
      case 6:
        await buildSlide6SwotAnalysis(pptx);
        break;
      case 7:
        await buildSlide7ProductConcept(pptx, viewState.slide7CardIndex);
        break;
      case 8:
        await buildSlide8ConsumerValuePackaging(pptx, viewState.slide8CardIndex);
        break;
      case 9:
        await buildSlide9SegmentationTargeting(pptx);
        break;
      case 10:
        await buildSlide10TargetPersona(pptx);
        break;
      case 11:
        await buildSlide11BrandPositioning(pptx);
        break;
      case 12:
        await buildSlide12StrategicApproach(pptx);
        break;
      case 13:
        await buildSlide13ImcOverview(pptx);
        break;
      case 14:
        await buildSlide14ImcPhase1(pptx);
        break;
      case 15:
        await buildSlide15ImcPhase2(pptx);
        break;
      case 16:
        await buildSlide16ImcPhase3(pptx);
        break;
      case 17:
        await buildSlide17BudgetAllocation(pptx);
        break;
      case 18:
        throw new Error(
          'Slide 09 is an interactive motion video film; select Slides 00–08 for editable .pptx export.'
        );
      default:
        throw new Error('Selected slide is not ready for PPTX export.');
    }

    const code = getSlideLabelCode(activeSlideIndex);
    const fileName = `Kem-Trang-Tien-Slide-${code}.pptx`;
    await pptx.writeFile({ fileName });
    return fileName;
  }

  // Export all 18 ready slides in presentation order starting with Cover Slide 00
  await buildSlide0Cover(pptx);
  await buildSlide1MarketOverview(pptx, 'impulse');
  await buildSlide2BrandOverview(pptx);
  await buildSlide3BrandIssues(pptx);
  await buildSlide4CompetitiveLandscape(pptx, {
    activeRowIndex: 0,
    isFocusMode: false,
  });
  await buildSlide5PositioningMap(pptx);
  await buildSlide6SwotAnalysis(pptx);
  await buildSlide7ProductConcept(pptx, 0);
  await buildSlide8ConsumerValuePackaging(pptx, 0);
  await buildSlide9SegmentationTargeting(pptx);
  await buildSlide10TargetPersona(pptx);
  await buildSlide11BrandPositioning(pptx);
  await buildSlide12StrategicApproach(pptx);
  await buildSlide13ImcOverview(pptx);
  await buildSlide14ImcPhase1(pptx);
  await buildSlide15ImcPhase2(pptx);
  await buildSlide16ImcPhase3(pptx);
  await buildSlide17BudgetAllocation(pptx);

  const fileName = 'Kem-Trang-Tien-Marketing-Deck.pptx';
  await pptx.writeFile({ fileName });
  return fileName;
}
