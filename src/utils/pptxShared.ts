import type PptxGenJS from 'pptxgenjs';
import { fitContainRect, getHanoiBackdropPng, preparePptxImage } from './pptxAssets';
import type { SegmentId } from '../data/deckData';

export const SLIDE_W = 13.333;
export const SLIDE_H = 7.5;
export const MARGIN_X = 0.28;
export const CONTENT_W = SLIDE_W - MARGIN_X * 2; // 12.773

export const FONT_MAIN = 'Montserrat';
export const FONT_CONDENSED = 'Anton';
export const FONT_SCRIPT = 'Dancing Script';

export const C = {
  green: '5E9C4F',
  deep: '3C7424',
  cream: 'FCF8D0',
  kraft: 'E4D8C0',
  agedKraft: 'B0A494',
  paper: 'F7F3EE',
  warmWhite: 'FAF7F2',
  white: 'FFFFFF',
  ink: '1F2419',
  muted: '5D6556',
  forest: '3C4830',
  line: 'D9D2C4',
  matcha: '92A43A',
  terracotta: 'B4432C',
  terracottaMid: 'C95D44',
  terracottaSoft: 'EBD8D3',
  terracottaTint: 'FBF5F2',
  mintTint: 'F2F7EE',
  sandTint: 'F5EFE4',
  amber: '8A5A1E',
  oliveMuted: '6D7D25',
  discontinuedBg: 'EBE6DC',
  celanoTeal: '005A59',
  wallsPlate: 'F6F6F6',
} as const;

export const CARD_SHADOW: PptxGenJS.ShadowProps = {
  type: 'outer',
  color: C.ink,
  opacity: 0.14,
  blur: 6,
  offset: 2,
  angle: 90,
};

export interface ExportPptxViewState {
  selectedSegment: SegmentId;
  competitiveRowIndex: number;
  isCompetitiveFocusMode: boolean;
  slide7CardIndex: number;
  slide8CardIndex: number;
}

export interface HeaderLogoOverride {
  src: string;
  knockoutBlack?: boolean;
  trimTransparent?: boolean;
  bgPatternSrc?: string;
}

export async function initSlideChrome(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  sectionCode: string,
  labelLine1: string,
  labelLine2: string,
  actionTitle: string,
  titleFontSize = 21,
  logoOverride?: HeaderLogoOverride
): Promise<void> {
  slide.background = { color: logoOverride?.bgPatternSrc ? '164726' : C.green };

  if (logoOverride?.bgPatternSrc) {
    // Full-bleed heritage emerald-and-gold lattice pattern backdrop
    const patternLeft = await preparePptxImage(logoOverride.bgPatternSrc, {
      mode: 'cover',
      targetAspect: (SLIDE_W / 2) / SLIDE_H,
      maxDimension: 1600,
    });
    slide.addImage({
      data: patternLeft.dataUrl,
      x: 0,
      y: 0,
      w: SLIDE_W / 2 + 0.02,
      h: SLIDE_H,
    });
    slide.addImage({
      data: patternLeft.dataUrl,
      x: SLIDE_W / 2,
      y: 0,
      w: SLIDE_W / 2 + 0.02,
      h: SLIDE_H,
    });
    // Subtle dark-green scrim to boost legibility of foreground cream typography
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: SLIDE_W,
      h: SLIDE_H,
      fill: { color: '11381D', transparency: 78 },
      line: { type: 'none' },
    });
  } else {
    // Subtle Hanoi street silhouette backdrop at bottom matching HanoiSketchBackdrop.tsx
    const backdropDataUrl = await getHanoiBackdropPng();
    slide.addImage({
      data: backdropDataUrl,
      x: 0,
      y: SLIDE_H - 2.02,
      w: SLIDE_W,
      h: 2.02,
    });
  }

  // Top-left Emblem Logo (default Kem Tràng Tiền White Crest, or slide-specific sub-brand emblem)
  const logoSrc = logoOverride?.src ?? '/assets/aistudio/logo-white_d688393c.png';
  const whiteLogo = await preparePptxImage(logoSrc, {
    mode: 'contain',
    knockoutBlack: logoOverride?.knockoutBlack,
    trimTransparent: logoOverride?.trimTransparent,
    maxDimension: 700,
  });
  const logoBox = logoOverride
    ? { x: MARGIN_X, y: 0.1, w: 1.08, h: 0.76 }
    : { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.68 };
  const logoRect = fitContainRect(logoBox, whiteLogo.width, whiteLogo.height);
  slide.addImage({
    data: whiteLogo.dataUrl,
    ...logoRect,
  });

  const dividerX = logoOverride ? 1.44 : 1.24;
  const labelX = logoOverride ? 1.52 : 1.32;
  const titleX = logoOverride ? 2.58 : 2.32;

  // Hairline vertical divider
  slide.addShape(pptx.ShapeType.line, {
    x: dividerX,
    y: 0.22,
    w: 0,
    h: 0.52,
    line: { color: C.cream, width: 1, transparency: 60 },
  });

  // Stacked chapter code & label
  slide.addText(
    [
      {
        text: `${sectionCode}\n`,
        options: { color: C.cream, fontSize: 10.5, bold: true },
      },
      {
        text: `${labelLine1}\n`,
        options: { color: C.white, fontSize: 10.5, bold: true },
      },
      {
        text: labelLine2,
        options: { color: C.white, fontSize: 10.5, bold: true },
      },
    ],
    {
      x: labelX,
      y: 0.19,
      w: 1.0,
      h: 0.58,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.05,
    }
  );

  // Full-width Action Title with heritage deep-green hard drop shadow
  slide.addText(actionTitle, {
    x: titleX,
    y: 0.12,
    w: SLIDE_W - MARGIN_X - titleX,
    h: 0.74,
    fontFace: FONT_MAIN,
    fontSize: titleFontSize,
    bold: true,
    color: C.cream,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.08,
    shadow: {
      type: 'outer',
      color: C.deep,
      blur: 0,
      offset: 2,
      angle: 45,
      opacity: 1,
    },
  });
}

export async function addKeyTakeawayBanner(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  keyTakeaway: string,
  y = 6.46,
  h = 0.84
): Promise<void> {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y,
    w: CONTENT_W,
    h,
    rectRadius: 0.12,
    fill: { color: C.cream },
    line: { color: C.deep, width: 1.5 },
    shadow: CARD_SHADOW,
  });

  const stamp = await preparePptxImage('/assets/aistudio/stamp-35trangtien_4c4e3daf.png', {
    mode: 'contain',
    maxDimension: 400,
    opacity: 0.9,
  });
  const stampSize = h - 0.18;
  slide.addImage({
    data: stamp.dataUrl,
    x: MARGIN_X + 0.18,
    y: y + 0.09,
    w: stampSize,
    h: stampSize,
    rotate: 354,
  });

  slide.addText(
    [
      {
        text: 'KEY TAKEAWAY:  ',
        options: {
          color: C.deep,
          bold: true,
          fontFace: FONT_MAIN,
          fontSize: 13,
        },
      },
      {
        text: keyTakeaway,
        options: {
          color: C.ink,
          bold: true,
          fontFace: FONT_MAIN,
          fontSize: 13,
        },
      },
    ],
    {
      x: MARGIN_X + 0.34 + stampSize,
      y: y + 0.06,
      w: CONTENT_W - (0.52 + stampSize),
      h: h - 0.12,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.2,
    }
  );
}
