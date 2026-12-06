import PptxGenJS from 'pptxgenjs';
import {
  SLIDE_9_DATA,
  SLIDE_10_DATA,
  SLIDE_11_DATA,
  SLIDE_12_DATA,
  SLIDE_13_DATA,
  SLIDE_14_DATA,
  SLIDE_15_DATA,
  SLIDE_16_DATA,
  SLIDE_17_DATA,
  type RichTextSegment,
  type StrategicShiftRowData,
} from '../data/deckData';
import { fitContainRect, preparePptxImage } from './pptxAssets';
import {
  C,
  CARD_SHADOW,
  CONTENT_W,
  FONT_MAIN,
  FONT_SCRIPT,
  MARGIN_X,
  SLIDE_H,
  SLIDE_W,
} from './pptxShared';

const GOLD_TEXT_HEX = 'F3C45B';

let cachedCurvedArrowPng: Promise<string> | null = null;

function getCurvedGoldArrowPng(): Promise<string> {
  if (cachedCurvedArrowPng) return cachedCurvedArrowPng;

  cachedCurvedArrowPng = new Promise<string>((resolve, reject) => {
    const svgMarkup = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 58" width="384" height="232">
        <path d="M 6 44 Q 38 6 80 18" fill="none" stroke="#F3C45B" stroke-width="5" stroke-linecap="round" />
        <polygon points="90,21 72,9 75,27" fill="#F3C45B" />
      </svg>
    `.trim();

    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 384;
      canvas.height = 232;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas context unavailable for curved arrow'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render curved arrow SVG'));
    };
    img.src = url;
  });

  return cachedCurvedArrowPng;
}

export async function buildSlide9SegmentationTargeting(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    bgImageSrc,
    axes,
    quadrants,
    targetSegment,
    metricsSectionLabel,
    behavioralMetrics,
    rationaleSectionLabel,
    strategicRationales,
    sourcesLine,
  } = SLIDE_9_DATA;

  // Full-bleed botanical green background artwork
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(bgImageSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome with Unified Action Title
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.68 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.24,
    y: 0.22,
    w: 0,
    h: 0.52,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '05\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'STP', options: { color: C.white, fontSize: 10.5, bold: true } },
    ],
    {
      x: 1.32,
      y: 0.19,
      w: 0.85,
      h: 0.58,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.22,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.22,
      h: 0.74,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // =========================================================================
  // BODY SPLIT: Left 48% Editorial L-Axis Matrix | Right 52% Profile & Proof
  // =========================================================================
  const topY = 0.98;
  const bodyH = SLIDE_H - topY - 0.22; // 6.30"
  const colGap = 0.28;
  const leftW = (CONTENT_W - colGap) * 0.48;
  const rightW = CONTENT_W - colGap - leftW;
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // -------------------------------------------------------------------------
  // COLUMN 1: Editorial L-Axis Off-White Matrix Card
  // -------------------------------------------------------------------------
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: topY,
    w: leftW,
    h: bodyH,
    rectRadius: 0.16,
    fill: { color: C.paper },
    line: { color: C.deep, width: 1.8 },
    shadow: CARD_SHADOW,
  });

  // Top Y-Axis Label
  slide.addText(
    [
      {
        text: `${axes.yHigh} `,
        options: { fontFace: FONT_MAIN, fontSize: 11.6, bold: true, color: C.ink },
      },
      {
        text: '(Low → High)',
        options: { fontFace: FONT_MAIN, fontSize: 10.4, italic: true, color: C.muted },
      },
    ],
    {
      x: leftX + 0.22,
      y: topY + 0.12,
      w: leftW - 0.44,
      h: 0.28,
      valign: 'middle',
      margin: 0,
    }
  );

  // L-Shaped Coordinate Lines
  const axisX = leftX + 0.28;
  const axisTopY = topY + 0.44;
  const botAxisY = topY + bodyH - 0.46;
  const axisRightX = leftX + leftW - 0.22;

  slide.addShape(pptx.ShapeType.line, {
    x: axisX,
    y: axisTopY,
    w: 0,
    h: botAxisY - axisTopY,
    line: { color: C.ink, width: 2.2, beginArrowType: 'triangle' },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: axisX,
    y: botAxisY,
    w: axisRightX - axisX,
    h: 0,
    line: { color: C.ink, width: 2.2, endArrowType: 'triangle' },
  });

  // X-Axis Bottom Endpoint Labels
  slide.addText(axes.xLow, {
    x: axisX + 0.12,
    y: botAxisY + 0.06,
    w: 2.4,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 10.6,
    italic: true,
    color: C.muted,
    valign: 'middle',
    margin: 0,
  });
  slide.addText(axes.xHigh, {
    x: axisRightX - 3.15,
    y: botAxisY + 0.06,
    w: 3.15,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 11.4,
    bold: true,
    color: C.ink,
    align: 'right',
    valign: 'middle',
    margin: 0,
  });

  // 4 Quadrant Cells Inside L-Frame
  const gridX = axisX + 0.14;
  const gridY = axisTopY + 0.04;
  const gridW = axisRightX - gridX;
  const gridH = botAxisY - gridY - 0.1;
  const qGap = 0.14;
  const qW = (gridW - qGap) / 2;
  const qH = (gridH - qGap) / 2;

  const qPosMap = {
    'top-left': { x: gridX, y: gridY },
    'top-right': { x: gridX + qW + qGap, y: gridY },
    'bottom-left': { x: gridX, y: gridY + qH + qGap },
    'bottom-right': { x: gridX + qW + qGap, y: gridY + qH + qGap },
  } as const;

  quadrants.forEach((q) => {
    const pos = qPosMap[q.position];
    if (q.isTarget) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: pos.x,
        y: pos.y,
        w: qW,
        h: qH,
        rectRadius: 0.16,
        fill: { color: C.deep },
        line: { type: 'none' },
        shadow: CARD_SHADOW,
      });

      slide.addText(
        [
          {
            text: `${q.badge ?? '★ TARGET SEGMENT'}\n`,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 10,
              bold: true,
              color: GOLD_TEXT_HEX,
            },
          },
          {
            text: `${q.title}\n`,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 14.5,
              bold: true,
              color: C.cream,
            },
          },
          {
            text: `${q.demographics}\n\n`,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 11.2,
              bold: true,
              color: 'E6F2D5',
            },
          },
          {
            text: q.quote,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 11.4,
              italic: true,
              color: C.white,
            },
          },
        ],
        {
          x: pos.x + 0.14,
          y: pos.y + 0.08,
          w: qW - 0.28,
          h: qH - 0.16,
          align: 'center',
          valign: 'middle',
          margin: 0,
          lineSpacingMultiple: 1.16,
        }
      );
    } else {
      slide.addText(
        [
          {
            text: `${q.title}\n`,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 14,
              bold: true,
              color: C.ink,
            },
          },
          {
            text: `${q.demographics}\n\n`,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 11.2,
              bold: true,
              color: C.deep,
            },
          },
          {
            text: q.quote,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 11.8,
              italic: true,
              color: '2C3326',
            },
          },
        ],
        {
          x: pos.x + 0.08,
          y: pos.y + 0.06,
          w: qW - 0.16,
          h: qH - 0.12,
          align: 'center',
          valign: 'middle',
          margin: 0,
          lineSpacingMultiple: 1.18,
        }
      );
    }
  });

  // Curved Gold Editorial Arrow bridging Matrix Top-Right toward Target Segment Title
  const curvedArrowUrl = await getCurvedGoldArrowPng();
  slide.addImage({
    data: curvedArrowUrl,
    x: leftX + leftW - 0.24,
    y: topY - 0.06,
    w: 0.88,
    h: 0.53,
  });

  // -------------------------------------------------------------------------
  // COLUMN 2: Target Profile Header + Light Paper Metrics & Rationale Panels
  // -------------------------------------------------------------------------
  // 1. Target Segment Editorial Heading
  slide.addText(
    [
      {
        text: `${targetSegment.sectionLabel}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11,
          bold: true,
          color: GOLD_TEXT_HEX,
        },
      },
      {
        text: `${targetSegment.title}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 21.5,
          bold: true,
          color: C.cream,
        },
      },
      {
        text: targetSegment.subtitle,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.6,
          bold: true,
          color: 'EBF3DF',
        },
      },
    ],
    {
      x: rightX,
      y: topY,
      w: rightW,
      h: 0.88,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.1,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.4,
        angle: 45,
        opacity: 0.85,
      },
    }
  );

  // 2. Key Behavioral Metrics Panel (Full-Width Horizontal Rows)
  const metPanelY = topY + 0.98;
  const metPanelH = 3.24;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: metPanelY,
    w: rightW,
    h: metPanelH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: rightX + 0.22,
    y: metPanelY + 0.22,
    w: 0.42,
    h: 0.04,
    fill: { color: C.deep },
    line: { type: 'none' },
  });
  slide.addText(metricsSectionLabel, {
    x: rightX + 0.74,
    y: metPanelY + 0.12,
    w: rightW - 0.96,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 12,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
  });

  const rowsStartY = metPanelY + 0.46;
  const rowH = (metPanelH - 0.56) / behavioralMetrics.length; // ~0.536" each

  behavioralMetrics.forEach((m, idx) => {
    const ry = rowsStartY + idx * rowH;

    if (idx > 0) {
      slide.addShape(pptx.ShapeType.line, {
        x: rightX + 0.22,
        y: ry,
        w: rightW - 0.44,
        h: 0,
        line: { color: C.line, width: 0.75 },
      });
    }

    slide.addText(m.value, {
      x: rightX + 0.22,
      y: ry + 0.02,
      w: 0.96,
      h: rowH - 0.04,
      fontFace: FONT_MAIN,
      fontSize: 21,
      bold: true,
      color: C.deep,
      valign: 'middle',
      margin: 0,
    });

    slide.addText(
      [
        {
          text: `${m.description} `,
          options: { fontFace: FONT_MAIN, fontSize: 12.6, bold: true, color: C.ink },
        },
        {
          text: `(${m.source})`,
          options: { fontFace: FONT_MAIN, fontSize: 10.8, bold: false, color: C.muted },
        },
      ],
      {
        x: rightX + 1.24,
        y: ry + 0.02,
        w: rightW - 1.46,
        h: rowH - 0.04,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.15,
      }
    );
  });

  // 3. Strategic Rationale Panel (Clean Bullet Rows — Full Remaining Height)
  const ratPanelY = metPanelY + metPanelH + 0.14;
  const ratPanelH = topY + bodyH - ratPanelY;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: ratPanelY,
    w: rightW,
    h: ratPanelH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: rightX + 0.22,
    y: ratPanelY + 0.22,
    w: 0.42,
    h: 0.04,
    fill: { color: C.deep },
    line: { type: 'none' },
  });
  slide.addText(rationaleSectionLabel, {
    x: rightX + 0.74,
    y: ratPanelY + 0.12,
    w: rightW - 0.96,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 12,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
  });

  const ratStartY = ratPanelY + 0.44;
  const ratRowH = (ratPanelH - 0.52) / strategicRationales.length;

  strategicRationales.forEach((item, idx) => {
    const ry = ratStartY + idx * ratRowH;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: rightX + 0.24,
      y: ry + ratRowH * 0.36,
      w: 0.08,
      h: 0.08,
      fill: { color: C.deep },
      line: { type: 'none' },
    });

    slide.addText(
      [
        {
          text: `${item.title}: `,
          options: { fontFace: FONT_MAIN, fontSize: 12.2, bold: true, color: C.ink },
        },
        {
          text: item.summary,
          options: { fontFace: FONT_MAIN, fontSize: 12, bold: false, color: '2C3326' },
        },
      ],
      {
        x: rightX + 0.42,
        y: ry,
        w: rightW - 0.64,
        h: ratRowH,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.16,
      }
    );
  });

  // Full Strategic Rationale paragraphs stored in presenter speaker notes
  const speakerNotes = strategicRationales
    .map((r, i) => `${i + 1}. ${r.title}: ${r.fullNote}`)
    .join('\n');
  slide.addNotes(`${speakerNotes}\n${sourcesLine}`);
}

export async function buildSlide10TargetPersona(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    bgImageSrc,
    personaHero,
    pillars,
    consumerInsight,
  } = SLIDE_10_DATA;

  // Full-bleed botanical green background artwork
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(bgImageSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome with Unified Action Title
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.68 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.24,
    y: 0.22,
    w: 0,
    h: 0.52,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '05\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'STP', options: { color: C.white, fontSize: 10.5, bold: true } },
    ],
    {
      x: 1.32,
      y: 0.19,
      w: 0.85,
      h: 0.58,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.22,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.22,
      h: 0.74,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // =========================================================================
  // BODY: 3-Column Layout (Near-Square Cards | Hero & Portrait | Near-Square Cards)
  // =========================================================================
  const topY = 0.96;
  const bodyH = SLIDE_H - topY - 0.16;
  const colGap = 0.22;
  const leftW = 3.96;
  const rightW = 4.22;
  const centerW = CONTENT_W - leftW - rightW - colGap * 2; // ~4.113"
  const leftX = MARGIN_X;
  const centerX = leftX + leftW + colGap;
  const rightX = centerX + centerW + colGap;

  const drawPillarCard = (
    pillar: (typeof pillars)[number],
    x: number,
    cardY: number,
    w: number,
    cardH: number,
    compact = false
  ) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: cardY,
      w,
      h: cardH,
      rectRadius: 0.14,
      fill: { color: C.paper },
      line: { color: C.line, width: 1 },
      shadow: CARD_SHADOW,
    });

    const ribbonH = 0.36;
    const ribbonFontSize = 12.2;
    const ribbonW = Math.min(
      w - 0.36,
      Math.max(2.4, pillar.ribbonTitle.length * 0.13 + 0.6)
    );
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.18,
      y: cardY - ribbonH / 2,
      w: ribbonW,
      h: ribbonH,
      rectRadius: 0.06,
      fill: { color: C.deep },
      line: { color: C.cream, width: 0.9, transparency: 65 },
      shadow: CARD_SHADOW,
    });

    slide.addText(pillar.ribbonTitle, {
      x: x + 0.22,
      y: cardY - ribbonH / 2,
      w: ribbonW - 0.08,
      h: ribbonH,
      fontFace: FONT_MAIN,
      fontSize: ribbonFontSize,
      bold: true,
      color: C.cream,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    const leadSize = 13.2;
    const bodySize = 13;
    const paraGap = compact ? 5 : 9;

    const textRuns: PptxGenJS.TextProps[] = [];
    pillar.bullets.forEach((b, idx) => {
      const gap = idx < pillar.bullets.length - 1 ? paraGap : 0;
      textRuns.push({
        text: '•  ',
        options: {
          fontFace: FONT_MAIN,
          fontSize: leadSize,
          bold: true,
          color: C.deep,
          paraSpaceAfter: gap,
        },
      });
      textRuns.push({
        text: `${b.lead} `,
        options: {
          fontFace: FONT_MAIN,
          fontSize: leadSize,
          bold: true,
          color: C.ink,
          paraSpaceAfter: gap,
        },
      });
      textRuns.push({
        text: idx < pillar.bullets.length - 1 ? `${b.body}\n` : b.body,
        options: {
          fontFace: FONT_MAIN,
          fontSize: bodySize,
          bold: false,
          color: '2C3326',
          paraSpaceAfter: gap,
        },
      });
    });

    slide.addText(textRuns, {
      x: x + 0.2,
      y: cardY + (compact ? 0.22 : 0.28),
      w: w - 0.4,
      h: cardH - (compact ? 0.28 : 0.38),
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: compact ? 1.13 : 1.18,
    });
  };

  // Left Column Cards (Near-square proportions filling top to bottom)
  const leftTopH = 2.66;
  const leftBotH = 3.16;
  const leftGap = 0.28;
  const leftStartY = topY + (bodyH - (leftTopH + leftBotH + leftGap)) / 2 + 0.06;
  drawPillarCard(pillars[0], leftX, leftStartY, leftW, leftTopH);
  drawPillarCard(pillars[1], leftX, leftStartY + leftTopH + leftGap, leftW, leftBotH);

  // Right Column Cards (Same 13pt text size as left, tightened padding to fit Consumer Insight below)
  const rightTopH = 1.66;
  const rightBotH = 1.92;
  const rightGap = 0.22;
  const rightStartY = topY + 0.08;
  drawPillarCard(pillars[2], rightX, rightStartY, rightW, rightTopH, true);
  drawPillarCard(pillars[3], rightX, rightStartY + rightTopH + rightGap, rightW, rightBotH, true);

  // Highlighted Consumer Insight Card below Card 4
  const insightY = rightStartY + rightTopH + rightGap + rightBotH + 0.26;
  const insightH = topY + bodyH - insightY;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: insightY,
    w: rightW,
    h: insightH,
    rectRadius: 0.14,
    fill: { color: C.cream },
    line: { color: 'D99B26', width: 1.8 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX + 0.18,
    y: insightY - 0.18,
    w: 2.52,
    h: 0.36,
    rectRadius: 0.06,
    fill: { color: C.amber },
    line: { color: C.cream, width: 0.9, transparency: 55 },
    shadow: CARD_SHADOW,
  });

  slide.addText(consumerInsight.ribbonTitle, {
    x: rightX + 0.22,
    y: insightY - 0.18,
    w: 2.44,
    h: 0.36,
    fontFace: FONT_MAIN,
    fontSize: 12.2,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: rightX + 0.19,
    y: insightY + 0.27,
    w: 0.045,
    h: insightH - 0.38,
    fill: { color: C.amber },
    line: { type: 'none' },
  });

  slide.addText(consumerInsight.quote, {
    x: rightX + 0.34,
    y: insightY + 0.22,
    w: rightW - 0.54,
    h: insightH - 0.28,
    fontFace: FONT_MAIN,
    fontSize: 12.6,
    bold: true,
    italic: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.13,
  });

  // -------------------------------------------------------------------------
  // CENTER COLUMN: Enlarged Persona Heading + Heritage Arch Frame + Portrait
  // -------------------------------------------------------------------------
  slide.addText(
    [
      {
        text: `${personaHero.kickerTop.toUpperCase()}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 13.5, bold: true, color: C.cream },
      },
      {
        text: `${personaHero.scriptMiddle}\n`,
        options: { fontFace: FONT_SCRIPT, fontSize: 42, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: `${personaHero.boldBottom}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 23.5, bold: true, color: C.cream },
      },
      {
        text: `${personaHero.profileName}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 11.4, bold: true, color: 'EBF3DF' },
      },
      {
        text: personaHero.profileRole,
        options: { fontFace: FONT_MAIN, fontSize: 11.4, bold: true, color: C.cream },
      },
    ],
    {
      x: centerX,
      y: topY - 0.02,
      w: centerW,
      h: 1.94,
      align: 'center',
      valign: 'top',
      margin: 0,
      lineSpacingMultiple: 0.96,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Custom Double-Lined Heritage Gold & Emerald Arch Frame Behind Portrait
  const frameTopY = topY + 2.02;
  const frameW = centerW - 0.72;
  const frameX = centerX + (centerW - frameW) / 2;
  const frameH = SLIDE_H - frameTopY;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: frameX,
    y: frameTopY,
    w: frameW,
    h: frameH + 0.4,
    rectRadius: 1.6,
    fill: { color: '19421B', transparency: 28 },
    line: { color: GOLD_TEXT_HEX, width: 1.8, transparency: 25 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: frameX + 0.08,
    y: frameTopY + 0.08,
    w: frameW - 0.16,
    h: frameH + 0.4,
    rectRadius: 1.5,
    fill: { type: 'none' },
    line: { color: C.cream, width: 0.9, transparency: 60 },
  });

  // Top Gold Diamond Accent on Arch Apex
  slide.addShape(pptx.ShapeType.diamond, {
    x: centerX + centerW / 2 - 0.09,
    y: frameTopY + 0.2,
    w: 0.18,
    h: 0.18,
    fill: { color: GOLD_TEXT_HEX, transparency: 45 },
    line: { color: GOLD_TEXT_HEX, width: 1.2 },
  });

  // Expanded Transparent Cutout Portrait of Minh Anh
  const portrait = await preparePptxImage(personaHero.portraitSrc, {
    mode: 'contain',
    trimTransparent: true,
    maxDimension: 1200,
  });
  const portraitStageTop = topY + 1.98;
  const portraitBox = fitContainRect(
    {
      x: centerX,
      y: portraitStageTop,
      w: centerW,
      h: SLIDE_H - portraitStageTop,
    },
    portrait.width,
    portrait.height
  );
  const portraitY = SLIDE_H - portraitBox.h;
  slide.addImage({
    data: portrait.dataUrl,
    x: portraitBox.x,
    y: portraitY,
    w: portraitBox.w,
    h: portraitBox.h,
  });

  // Full Verbatim Speaker Notes for Presenters
  const notesSections = pillars
    .map((pillar) => {
      const lines = pillar.bullets.map((b) => `  • ${b.fullNote}`).join('\n');
      return `${pillar.ribbonTitle}\n${lines}`;
    })
    .join('\n\n');
  slide.addNotes(
    `${personaHero.profileName} | ${personaHero.profileRole}\n\n${notesSections}\n\n${consumerInsight.ribbonTitle}\n${consumerInsight.quote}`
  );
}

export async function buildSlide11BrandPositioning(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    bgImageSrc,
    partA,
    partB,
  } = SLIDE_11_DATA;
  const { flipCard, mantra } = partA;

  // Full-bleed botanical green background artwork
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(bgImageSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome with Unified Action Title
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.68 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.24,
    y: 0.22,
    w: 0,
    h: 0.52,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '05\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'STP', options: { color: C.white, fontSize: 10.5, bold: true } },
    ],
    {
      x: 1.32,
      y: 0.19,
      w: 0.85,
      h: 0.58,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.22,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.22,
      h: 0.74,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // =========================================================================
  // TWO-COLUMN ASYMMETRIC ARCHITECTURE (60fr TWO-CARD PART A | 40fr HUGGED PART B)
  // =========================================================================
  const topY = 0.94;
  const botY = SLIDE_H - 0.18;
  const colGap = 0.26;
  const leftW = 7.48;
  const rightW = CONTENT_W - leftW - colGap; // ~4.993"
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // -------------------------------------------------------------------------
  // LEFT COLUMN: PART A — EXACTLY TWO CARDS
  // -------------------------------------------------------------------------
  slide.addText(partA.sectionLabel, {
    x: leftX,
    y: topY,
    w: 3.9,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 3.92,
    y: topY + 0.11,
    w: leftW - 3.92,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  // CARD 1 (Front): 1. POINTS-OF-PARITY vs. POINTS-OF-DIFFERENCE (Balanced 56% Primary Card)
  const card1Y = topY + 0.4;
  const card1H = 3.16;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: card1Y,
    w: leftW,
    h: card1H,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX + 0.18,
    y: card1Y - 0.16,
    w: 4.18,
    h: 0.34,
    rectRadius: 0.06,
    fill: { color: C.deep },
    line: { color: C.cream, width: 0.85, transparency: 65 },
    shadow: CARD_SHADOW,
  });
  slide.addText(flipCard.frontRibbonTitle, {
    x: leftX + 0.22,
    y: card1Y - 0.16,
    w: 4.1,
    h: 0.34,
    fontFace: FONT_MAIN,
    fontSize: 10.6,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  const halfW = leftW / 2;
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + halfW,
    y: card1Y + 0.28,
    w: 0,
    h: card1H - 0.44,
    line: { color: C.line, width: 0.85 },
  });

  const buildSentenceRuns = (
    subTitle: string,
    titleColor: string,
    bulletColor: string,
    items: typeof flipCard.popItems
  ): PptxGenJS.TextProps[] => {
    const runs: PptxGenJS.TextProps[] = [
      {
        text: `${subTitle}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11,
          bold: true,
          color: titleColor,
          paraSpaceAfter: 9,
        },
      },
    ];
    items.forEach((item, idx) => {
      const gap = idx < items.length - 1 ? 10 : 0;
      runs.push({
        text: '• ',
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.6,
          bold: true,
          color: bulletColor,
          paraSpaceAfter: gap,
        },
      });
      runs.push({
        text: `${item.title}: `,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.6,
          bold: true,
          color: C.ink,
          paraSpaceAfter: gap,
        },
      });
      runs.push({
        text: idx < items.length - 1 ? `${item.sentence}\n` : item.sentence,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.4,
          bold: false,
          color: '2C3326',
          paraSpaceAfter: gap,
        },
      });
    });
    return runs;
  };

  slide.addText(
    buildSentenceRuns(flipCard.popTitle, C.muted, C.muted, flipCard.popItems),
    {
      x: leftX + 0.22,
      y: card1Y + 0.28,
      w: halfW - 0.4,
      h: card1H - 0.42,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.22,
    }
  );

  slide.addText(
    buildSentenceRuns(flipCard.podTitle, C.deep, C.deep, flipCard.podItems),
    {
      x: leftX + halfW + 0.2,
      y: card1Y + 0.28,
      w: halfW - 0.4,
      h: card1H - 0.42,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.22,
    }
  );

  // CARD 2: BALANCED 3. MASTER BRAND MANTRA (~44% OF PART A)
  const manY = card1Y + card1H + 0.28;
  const manH = botY - manY; // ~2.54"
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: manY,
    w: leftW,
    h: manH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX + 0.18,
    y: manY - 0.16,
    w: 2.58,
    h: 0.34,
    rectRadius: 0.06,
    fill: { color: C.deep },
    line: { color: C.cream, width: 0.85, transparency: 65 },
    shadow: CARD_SHADOW,
  });
  slide.addText(mantra.ribbonTitle, {
    x: leftX + 0.22,
    y: manY - 0.16,
    w: 2.5,
    h: 0.34,
    fontFace: FONT_MAIN,
    fontSize: 10.6,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  const pillarW = leftW / 3;
  mantra.pillars.forEach((pillar, idx) => {
    const px = leftX + idx * pillarW;
    if (idx > 0) {
      slide.addShape(pptx.ShapeType.line, {
        x: px,
        y: manY + 0.3,
        w: 0,
        h: manH - 0.46,
        line: { color: C.line, width: 0.85 },
      });
    }

    slide.addText(
      [
        {
          text: `${pillar.word}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 17.2, bold: true, color: C.deep },
        },
        {
          text: `${pillar.role.toUpperCase()}\n\n`,
          options: { fontFace: FONT_MAIN, fontSize: 10, bold: true, color: C.amber },
        },
        {
          text: pillar.description,
          options: { fontFace: FONT_MAIN, fontSize: 12.2, bold: false, color: '2C3326' },
        },
      ],
      {
        x: px + 0.2,
        y: manY + 0.22,
        w: pillarW - 0.4,
        h: manH - 0.32,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.2,
      }
    );
  });

  // -------------------------------------------------------------------------
  // RIGHT COLUMN: PART B — CONTENT-HUGGED VALUE PROPOSITION (EMERALD & GOLD STYLE)
  // -------------------------------------------------------------------------
  slide.addText(partB.sectionLabel, {
    x: rightX,
    y: topY,
    w: 3.45,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 3.48,
    y: topY + 0.11,
    w: rightW - 3.48,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  // Centered, Content-Hugged Height in Deep Forest Emerald & Gold Border
  const valH = 5.02;
  const valY = topY + 0.38 + (botY - (topY + 0.38) - valH) / 2;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: valY,
    w: rightW,
    h: valH,
    rectRadius: 0.16,
    fill: { color: '143C17' },
    line: { color: GOLD_TEXT_HEX, width: 1.8 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX + 0.2,
    y: valY - 0.17,
    w: 3.04,
    h: 0.34,
    rectRadius: 0.06,
    fill: { color: C.deep },
    line: { color: GOLD_TEXT_HEX, width: 0.9, transparency: 45 },
    shadow: CARD_SHADOW,
  });
  slide.addText(partB.ribbonTitle, {
    x: rightX + 0.24,
    y: valY - 0.17,
    w: 2.96,
    h: 0.34,
    fontFace: FONT_MAIN,
    fontSize: 10.6,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  // Trimmed Large Transparent Metallic Gold Nhã Vị Non Sông Crest
  const lineLogo = await preparePptxImage(partB.lineLogoSrc, {
    mode: 'contain',
    trimTransparent: true,
    maxDimension: 1200,
  });
  const lineLogoRect = fitContainRect(
    { x: rightX + 0.9, y: valY + 0.28, w: rightW - 1.8, h: 1.04 },
    lineLogo.width,
    lineLogo.height
  );
  slide.addImage({ data: lineLogo.dataUrl, ...lineLogoRect });

  // Horizontal Hairline Gold Divider
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 0.85,
    y: valY + 1.44,
    w: rightW - 1.7,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 45 },
  });

  // Vertical Gold Quote Bar beside Enlarged Product Value Proposition
  slide.addShape(pptx.ShapeType.rect, {
    x: rightX + 0.24,
    y: valY + 1.64,
    w: 0.045,
    h: valH - 2.32,
    fill: { color: GOLD_TEXT_HEX },
    line: { type: 'none' },
  });

  slide.addText(
    partB.segments.map((seg) => ({
      text: seg.text,
      options: {
        fontFace: FONT_MAIN,
        fontSize: 13.3,
        bold: Boolean(seg.highlight),
        color: seg.highlight ? GOLD_TEXT_HEX : C.cream,
      },
    })),
    {
      x: rightX + 0.4,
      y: valY + 1.56,
      w: rightW - 0.64,
      h: valH - 2.16,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.24,
    }
  );

  // Quiet Craft Footer
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 0.26,
    y: valY + valH - 0.46,
    w: rightW - 0.52,
    h: 0,
    line: { color: C.cream, width: 0.65, transparency: 78 },
  });
  slide.addText('Since 1958 Heritage Craft  ·  WinMart / WM+ & Branded Stores', {
    x: rightX + 0.26,
    y: valY + valH - 0.4,
    w: rightW - 0.52,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 10.4,
    bold: true,
    color: 'EBF3DF',
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  // Speaker Notes with Flip-Side Full Master Brand Positioning Statement
  const popNotes = flipCard.popItems.map((i) => `  • ${i.title}: ${i.sentence}`).join('\n');
  const podNotes = flipCard.podItems.map((i) => `  • ${i.title}: ${i.sentence}`).join('\n');
  const posText = flipCard.positioningSegments.map((s) => s.text).join('');
  const valText = partB.segments.map((s) => s.text).join('');

  slide.addNotes(
    `PART A: MASTER BRAND — KEM TRÀNG TIỀN\n\nPOPs:\n${popNotes}\n\nPODs:\n${podNotes}\n\n${flipCard.backRibbonTitle}:\n${posText}\n\n${mantra.ribbonTitle}: AUTHENTIC · HERITAGE · INDULGENCE\n\nPART B: NHÃ VỊ NON SÔNG\n${valText}`
  );
}

export async function buildSlide12StrategicApproach(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    topLayerLabel,
    middleLayerLabel,
    bottomLayerLabel,
    brandShiftRow,
    consumerShiftRows,
    getToByPillars,
  } = SLIDE_12_DATA;

  // Full-bleed botanical green emerald background
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.66 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.24,
    y: 0.21,
    w: 0,
    h: 0.52,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '06\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'APPROACH', options: { color: C.white, fontSize: 9.8, bold: true } },
    ],
    {
      x: 1.32,
      y: 0.18,
      w: 0.98,
      h: 0.56,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.2, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.2, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.36,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.36,
      h: 0.72,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // LAYER 1: TOP LAYER — BRAND SHIFT (CURRENT vs DESIRED side by side)
  slide.addText(topLayerLabel, {
    x: MARGIN_X,
    y: 0.92,
    w: 3.3,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: MARGIN_X + 3.32,
    y: 1.03,
    w: CONTENT_W - 3.32,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const brandY = 1.18;
  const brandH = 1.32;
  const arrowW = 0.36;
  const brandColW = (CONTENT_W - arrowW) / 2; // ~6.206"
  const brandDesX = MARGIN_X + brandColW + arrowW;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y: brandY,
    w: brandColW,
    h: brandH,
    rectRadius: 0.12,
    fill: { color: C.sandTint },
    line: { color: 'C6BBA6', width: 1 },
    shadow: CARD_SHADOW,
  });
  slide.addText(
    [
      {
        text: `${brandShiftRow.currentStageTitle.toUpperCase()}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10,
          bold: true,
          color: C.terracotta,
          paraSpaceAfter: 4,
        },
      },
      {
        text: brandShiftRow.currentCopy,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.4,
          bold: false,
          color: '2C3326',
        },
      },
    ],
    {
      x: MARGIN_X + 0.2,
      y: brandY + 0.08,
      w: brandColW - 0.4,
      h: brandH - 0.16,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.2,
    }
  );

  slide.addText('→', {
    x: MARGIN_X + brandColW,
    y: brandY,
    w: arrowW,
    h: brandH,
    fontFace: FONT_MAIN,
    fontSize: 18,
    bold: true,
    color: GOLD_TEXT_HEX,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: brandDesX,
    y: brandY,
    w: brandColW,
    h: brandH,
    rectRadius: 0.12,
    fill: { color: C.mintTint },
    line: { color: C.deep, width: 1.4 },
    shadow: CARD_SHADOW,
  });
  slide.addText(
    [
      {
        text: `${brandShiftRow.desiredStageTitle.toUpperCase()}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10,
          bold: true,
          color: C.deep,
          paraSpaceAfter: 4,
        },
      },
      {
        text: brandShiftRow.desiredCopy,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.4,
          bold: true,
          color: C.ink,
        },
      },
    ],
    {
      x: brandDesX + 0.2,
      y: brandY + 0.08,
      w: brandColW - 0.4,
      h: brandH - 0.16,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.2,
    }
  );

  // LAYER 2: MIDDLE LAYER — 3 SIDE-BY-SIDE CARDS (THINK | FEEL | DO)
  slide.addText(middleLayerLabel, {
    x: MARGIN_X,
    y: 2.44,
    w: 7.7,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: MARGIN_X + 7.72,
    y: 2.55,
    w: CONTENT_W - 7.72,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const midY = 2.66;
  const midH = 3.20;
  const cardGap = 0.2;
  const cardW = (CONTENT_W - cardGap * 2) / 3; // ~4.124"

  for (let idx = 0; idx < consumerShiftRows.length; idx++) {
    const row = consumerShiftRows[idx];
    const cx = MARGIN_X + idx * (cardW + cardGap);

    // Dual-stage stacked card container
    slide.addShape(pptx.ShapeType.roundRect, {
      x: cx,
      y: midY,
      w: cardW,
      h: midH,
      rectRadius: 0.14,
      fill: { color: C.mintTint },
      line: { color: C.deep, width: 1.2 },
      shadow: CARD_SHADOW,
    });

    // Top Current Stage Band
    slide.addShape(pptx.ShapeType.rect, {
      x: cx + 0.04,
      y: midY + 0.04,
      w: cardW - 0.08,
      h: 1.50,
      fill: { color: C.sandTint },
      line: { type: 'none' },
    });

    slide.addShape(pptx.ShapeType.line, {
      x: cx + 0.14,
      y: midY + 1.56,
      w: cardW - 0.28,
      h: 0,
      line: { color: C.deep, width: 0.9, transparency: 50 },
    });

    // Sad Mascot Top Band
    if (row.currentMascotSrc) {
      const sadImg = await preparePptxImage(row.currentMascotSrc, {
        mode: 'contain',
        trimTransparent: true,
        maxDimension: 600,
      });
      const sadRect = fitContainRect(
        { x: cx + 0.08, y: midY + 0.08, w: 1.15, h: 1.38 },
        sadImg.width,
        sadImg.height
      );
      slide.addImage({ data: sadImg.dataUrl, ...sadRect });
    }

    const rawCurrentCopy = row.currentCopy.replace(/^"+|"+$/g, '').trim();
    const rawDesiredCopy = row.desiredCopy.replace(/^"+|"+$/g, '').trim();
    const pptxCurrentText = row.dimension === 'THINK' ? `"${rawCurrentCopy}"` : rawCurrentCopy;
    const pptxDesiredText = row.dimension === 'THINK' ? `"${rawDesiredCopy}"` : rawDesiredCopy;

    slide.addText(
      [
        {
          text: `${row.dimension} · CURRENT STAGE\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 9.6,
            bold: true,
            color: C.terracotta,
            paraSpaceAfter: 3,
          },
        },
        {
          text: pptxCurrentText,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 9.3,
            bold: false,
            color: '353C2E',
          },
        },
      ],
      {
        x: cx + 1.28,
        y: midY + 0.06,
        w: cardW - 1.38,
        h: 1.42,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.14,
      }
    );

    // Happy Mascot Bottom Band
    if (row.desiredMascotSrc) {
      const happyImg = await preparePptxImage(row.desiredMascotSrc, {
        mode: 'contain',
        trimTransparent: true,
        maxDimension: 600,
      });
      const happyRect = fitContainRect(
        { x: cx + 0.08, y: midY + 1.64, w: 1.15, h: 1.40 },
        happyImg.width,
        happyImg.height
      );
      slide.addImage({ data: happyImg.dataUrl, ...happyRect });
    }

    slide.addText(
      [
        {
          text: `${row.dimension} · DESIRED STAGE\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 9.6,
            bold: true,
            color: C.deep,
            paraSpaceAfter: 3,
          },
        },
        {
          text: pptxDesiredText,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 9.3,
            bold: true,
            color: C.ink,
          },
        },
      ],
      {
        x: cx + 1.28,
        y: midY + 1.62,
        w: cardW - 1.38,
        h: midH - 1.68,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.14,
      }
    );
  }

  // LAYER 3: GET – TO – BY STATEMENT (Cream & Amber-Gold Spotlight Card)
  slide.addText(bottomLayerLabel, {
    x: MARGIN_X,
    y: 5.92,
    w: 4.3,
    h: 0.20,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: MARGIN_X + 4.32,
    y: 6.02,
    w: CONTENT_W - 4.32,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const gtbY = 6.10;
  const gtbH = 1.22;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y: gtbY,
    w: CONTENT_W,
    h: gtbH,
    rectRadius: 0.14,
    fill: { color: C.cream },
    line: { color: 'D99B26', width: 1.6 },
    shadow: CARD_SHADOW,
  });

  const colWidths = [2.75, 5.0, 5.023];
  let cursorX = MARGIN_X;
  getToByPillars.forEach((pillar, idx) => {
    const w = colWidths[idx];
    if (idx > 0) {
      slide.addShape(pptx.ShapeType.line, {
        x: cursorX,
        y: gtbY + 0.18,
        w: 0,
        h: gtbH - 0.36,
        line: { color: 'D99B26', width: 0.85, transparency: 45 },
      });
    }
    slide.addText(
      [
        {
          text: `${pillar.label}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 12.6,
            bold: true,
            color: C.amber,
            paraSpaceAfter: 4,
          },
        },
        {
          text: pillar.copy,
          options: {
            fontFace: FONT_MAIN,
            fontSize: pillar.key === 'GET' ? 15.5 : 11.8,
            bold: pillar.key === 'GET' || false,
            color: pillar.key === 'GET' ? C.ink : '2C3326',
          },
        },
      ],
      {
        x: cursorX + 0.22,
        y: gtbY + 0.10,
        w: w - 0.44,
        h: gtbH - 0.20,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.18,
      }
    );
    cursorX += w;
  });

  slide.addNotes(
    `${topLayerLabel}\nCurrent: ${brandShiftRow.currentCopy}\nDesired: ${brandShiftRow.desiredCopy}\n\n${middleLayerLabel}\n` +
      consumerShiftRows
        .map(
          (r) => `${r.dimension}\n  Current: ${r.currentCopy}\n  Desired: ${r.desiredCopy}`
        )
        .join('\n') +
      `\n\n${bottomLayerLabel}\n` +
      getToByPillars.map((p) => `${p.label}: ${p.copy}`).join('\n')
  );
}

function buildPptxRichBullets(
  bullets: RichTextSegment[][],
  fontSize: number,
  baseColor: string,
  highlightColor: string,
  bulletColor: string
): PptxGenJS.TextProps[] {
  const runs: PptxGenJS.TextProps[] = [];
  bullets.forEach((segments, bIdx) => {
    const isLastBullet = bIdx === bullets.length - 1;
    runs.push({
      text: '• ',
      options: {
        fontFace: FONT_MAIN,
        fontSize,
        bold: true,
        color: bulletColor,
      },
    });
    segments.forEach((seg, sIdx) => {
      const isLastSeg = sIdx === segments.length - 1;
      runs.push({
        text: isLastSeg && !isLastBullet ? `${seg.text}\n` : seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? highlightColor : baseColor,
          paraSpaceAfter: isLastSeg && !isLastBullet ? 3.5 : 0,
        },
      });
    });
  });
  return runs;
}

export async function buildSlide13ImcOverview(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    dimensionColumnHeader,
    rowLabels,
    bigIdeaLabel,
    bigIdeaCopy,
    keyMessageLabel,
    keyMessageCopy,
    alwaysOnItems,
    phases,
  } = SLIDE_13_DATA;

  // Full-bleed botanical emerald background
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.86, h: 0.64 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.22,
    y: 0.20,
    w: 0,
    h: 0.50,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '07\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'IMC', options: { color: C.white, fontSize: 9.8, bold: true } },
    ],
    {
      x: 1.30,
      y: 0.18,
      w: 0.72,
      h: 0.54,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.08,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.08,
      h: 0.68,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Matrix Layout Geometry (6.52" total matrix height)
  const railW = 1.48;
  const colGap = 0.10;
  const rowGap = 0.07;
  const phaseStartX = MARGIN_X + railW + colGap;
  const phaseW = (CONTENT_W - railW - colGap * 3) / 3; // ~3.664"
  const fullSpanW = CONTENT_W - railW - colGap; // ~11.193"

  const addRailBox = (y: number, h: number, label: string, isHeader = false) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: MARGIN_X,
      y,
      w: railW,
      h,
      rectRadius: 0.08,
      fill: { color: isHeader ? '113114' : '18441C' },
      line: {
        color: isHeader ? GOLD_TEXT_HEX : C.deep,
        width: isHeader ? 1.1 : 1,
        transparency: isHeader ? 40 : 0,
      },
      shadow: CARD_SHADOW,
    });
    slide.addText(label, {
      x: MARGIN_X + 0.08,
      y,
      w: railW - 0.16,
      h,
      fontFace: FONT_MAIN,
      fontSize: 10.2,
      bold: true,
      color: isHeader ? GOLD_TEXT_HEX : C.cream,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.14,
    });
  };

  let curY = 0.85;

  // ROW 0: DIMENSION + PHASE HEADERS
  const headerH = 0.36;
  addRailBox(curY, headerH, dimensionColumnHeader, true);
  phases.forEach((phase, idx) => {
    const px = phaseStartX + idx * (phaseW + colGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: curY,
      w: phaseW,
      h: headerH,
      rectRadius: 0.08,
      fill: { color: '28541A' },
      line: { color: GOLD_TEXT_HEX, width: 1.1, transparency: 30 },
      shadow: CARD_SHADOW,
    });
    slide.addText(phase.phaseHeader, {
      x: px + 0.1,
      y: curY,
      w: phaseW - 0.2,
      h: headerH,
      fontFace: FONT_MAIN,
      fontSize: 12.0,
      bold: true,
      color: C.cream,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  });

  curY += headerH + rowGap;

  // ROW 1: TIMELINE (Clean Month 1 – Month 3 + Seasonal Occasion)
  const timelineH = 0.50;
  addRailBox(curY, timelineH, rowLabels.timeline);
  phases.forEach((phase, idx) => {
    const px = phaseStartX + idx * (phaseW + colGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: curY,
      w: phaseW,
      h: timelineH,
      rectRadius: 0.08,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });
    slide.addText(
      [
        {
          text: `${phase.monthRangeLabel}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 11.4, bold: true, color: '18441C' },
        },
        {
          text: phase.seasonOccasion,
          options: { fontFace: FONT_MAIN, fontSize: 9.8, italic: true, color: C.forest },
        },
      ],
      {
        x: px + 0.10,
        y: curY + 0.04,
        w: phaseW - 0.20,
        h: timelineH - 0.08,
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.15,
      }
    );
  });

  curY += timelineH + rowGap;

  // ROW 2: OBJECTIVES
  const objH = 1.46;
  addRailBox(curY, objH, rowLabels.objectives);
  phases.forEach((phase, idx) => {
    const px = phaseStartX + idx * (phaseW + colGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: curY,
      w: phaseW,
      h: objH,
      rectRadius: 0.08,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });
    slide.addText(
      buildPptxRichBullets(phase.objectives, 10.6, '2C3326', '18441C', C.deep),
      {
        x: px + 0.14,
        y: curY + 0.06,
        w: phaseW - 0.28,
        h: objH - 0.12,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.15,
      }
    );
  });

  curY += objH + rowGap;

  // ROW 3: BIG IDEA & KEY MESSAGE (Persona-Inspired Emerald, Gold Script & Cream Black Lockup)
  const msgH = 0.62;
  addRailBox(curY, msgH, rowLabels.bigIdeaKeyMessage);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: phaseStartX,
    y: curY,
    w: fullSpanW,
    h: msgH,
    rectRadius: 0.08,
    fill: { color: '113715' },
    line: { color: GOLD_TEXT_HEX, width: 1.8 },
    shadow: CARD_SHADOW,
  });

  const leftHalfW = fullSpanW * 0.44;
  const rightHalfW = fullSpanW * 0.56;
  slide.addText(
    [
      {
        text: `${bigIdeaLabel}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 8.5, bold: true, color: C.cream },
      },
      {
        text: bigIdeaCopy,
        options: { fontFace: FONT_SCRIPT, fontSize: 21.5, bold: true, color: GOLD_TEXT_HEX },
      },
    ],
    {
      x: phaseStartX + 0.16,
      y: curY + 0.03,
      w: leftHalfW - 0.24,
      h: msgH - 0.06,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 0.96,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.6,
        angle: 45,
        opacity: 0.92,
      },
    }
  );

  slide.addShape(pptx.ShapeType.line, {
    x: phaseStartX + leftHalfW,
    y: curY + 0.12,
    w: 0,
    h: msgH - 0.24,
    line: { color: GOLD_TEXT_HEX, width: 0.9, transparency: 45 },
  });

  slide.addText(
    [
      {
        text: `${keyMessageLabel}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 8.5, bold: true, color: C.cream },
      },
      {
        text: keyMessageCopy.toUpperCase(),
        options: { fontFace: FONT_MAIN, fontSize: 13.0, bold: true, color: C.cream },
      },
    ],
    {
      x: phaseStartX + leftHalfW + 0.12,
      y: curY + 0.04,
      w: rightHalfW - 0.24,
      h: msgH - 0.08,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.6,
        angle: 45,
        opacity: 0.92,
      },
    }
  );

  curY += msgH + rowGap;

  // ROW 4: KEY HOOK / ACTIVITY (Warm Amber-Gold Spotlight Cards)
  const hookH = 1.22;
  addRailBox(curY, hookH, rowLabels.keyHook);
  phases.forEach((phase, idx) => {
    const px = phaseStartX + idx * (phaseW + colGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: curY,
      w: phaseW,
      h: hookH,
      rectRadius: 0.08,
      fill: { color: C.cream },
      line: { color: 'D99B26', width: 1.5 },
      shadow: CARD_SHADOW,
    });
    slide.addText(
      buildPptxRichBullets(phase.keyHooks, 10.2, C.ink, C.amber, C.amber),
      {
        x: px + 0.14,
        y: curY + 0.06,
        w: phaseW - 0.28,
        h: hookH - 0.12,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.14,
      }
    );
  });

  curY += hookH + rowGap;

  // ROW 5: SUPPORTING ACTIVITIES
  const supH = 1.42;
  addRailBox(curY, supH, rowLabels.supporting);
  phases.forEach((phase, idx) => {
    const px = phaseStartX + idx * (phaseW + colGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: px,
      y: curY,
      w: phaseW,
      h: supH,
      rectRadius: 0.08,
      fill: { color: C.paper },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });
    slide.addText(
      buildPptxRichBullets(phase.supportingActivities, 9.7, '2C3326', '18441C', C.deep),
      {
        x: px + 0.14,
        y: curY + 0.06,
        w: phaseW - 0.28,
        h: supH - 0.12,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.12,
      }
    );
  });

  curY += supH + rowGap;

  // ROW 6: ALWAYS-ON (Full-Width Foundation Bar)
  const alwaysH = 0.56;
  addRailBox(curY, alwaysH, rowLabels.alwaysOn);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: phaseStartX,
    y: curY,
    w: fullSpanW,
    h: alwaysH,
    rectRadius: 0.08,
    fill: { color: 'EFE7D6' },
    line: { color: 'C6BBA6', width: 1 },
    shadow: CARD_SHADOW,
  });

  const alwaysRuns: PptxGenJS.TextProps[] = [];
  alwaysOnItems.forEach((item, idx) => {
    alwaysRuns.push({
      text: `(${item.number}) `,
      options: { fontFace: FONT_MAIN, fontSize: 9.8, bold: true, color: C.deep },
    });
    alwaysRuns.push({
      text: item.title,
      options: { fontFace: FONT_MAIN, fontSize: 9.8, bold: true, color: C.ink },
    });
    if (item.detail) {
      alwaysRuns.push({
        text: ` ${item.detail}`,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: false, color: C.forest },
      });
    }
    if (idx < alwaysOnItems.length - 1) {
      alwaysRuns.push({
        text: '    ·    ',
        options: { fontFace: FONT_MAIN, fontSize: 9.8, bold: true, color: C.amber },
      });
    }
  });
  slide.addText(alwaysRuns, {
    x: phaseStartX + 0.18,
    y: curY + 0.04,
    w: fullSpanW - 0.36,
    h: alwaysH - 0.08,
    align: 'center',
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });

  slide.addNotes(
    `IMC MASTER PLAN\n${bigIdeaLabel}: ${bigIdeaCopy}\n${keyMessageLabel}: ${keyMessageCopy}\n\n` +
      phases
        .map(
          (p) =>
            `${p.phaseHeader} (${p.monthRangeLabel} - ${p.seasonOccasion})\n` +
            `Objectives:\n- ${p.objectives.map((s) => s.map((t) => t.text).join('')).join('\n- ')}\n` +
            `Key Hooks:\n- ${p.keyHooks.map((s) => s.map((t) => t.text).join('')).join('\n- ')}\n` +
            `Supporting:\n- ${p.supportingActivities.map((s) => s.map((t) => t.text).join('')).join('\n- ')}`
        )
        .join('\n\n')
  );
}

export async function buildSlide14ImcPhase1(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    objectivesHeading,
    keyHookHeading,
    supportingHeading,
    smartObjectives,
    keyHook,
    supportingActivities,
  } = SLIDE_14_DATA;

  // Full-bleed botanical emerald background
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.86, h: 0.64 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.22,
    y: 0.2,
    w: 0,
    h: 0.5,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '07\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'IMC', options: { color: C.white, fontSize: 9.8, bold: true } },
    ],
    {
      x: 1.3,
      y: 0.18,
      w: 0.72,
      h: 0.54,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.08,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.08,
      h: 0.68,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Option B 2-Column Layout (44fr Left | 56fr Right)
  const topY = 0.94;
  const botY = SLIDE_H - 0.18;
  const colGap = 0.24;
  const leftW = 5.52;
  const rightW = CONTENT_W - leftW - colGap; // ~7.013"
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // LEFT TOP: SMART OBJECTIVES
  slide.addText(objectivesHeading, {
    x: leftX,
    y: topY,
    w: 2.0,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.04,
    y: topY + 0.11,
    w: leftW - 2.04,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const objStartY = topY + 0.28;
  const objH = 0.92;
  const objGap = 0.1;

  smartObjectives.forEach((obj, idx) => {
    const oy = objStartY + idx * (objH + objGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX,
      y: oy,
      w: leftW,
      h: objH,
      rectRadius: 0.1,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    const metricBoxW = 1.38;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX + 0.04,
      y: oy + 0.04,
      w: metricBoxW,
      h: objH - 0.08,
      rectRadius: 0.08,
      fill: { color: '163F1A' },
      line: { type: 'none' },
    });

    slide.addText(
      [
        {
          text: `${obj.primaryMetric}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 18, bold: true, color: GOLD_TEXT_HEX },
        },
        {
          text: obj.secondaryMetric.toUpperCase(),
          options: { fontFace: FONT_MAIN, fontSize: 8.6, bold: true, color: C.cream },
        },
      ],
      {
        x: leftX + 0.08,
        y: oy + 0.06,
        w: metricBoxW - 0.08,
        h: objH - 0.12,
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.08,
      }
    );

    slide.addText(
      obj.segments.map((seg) => ({
        text: seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 11.2,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? '18441C' : '2C3326',
        },
      })),
      {
        x: leftX + metricBoxW + 0.18,
        y: oy + 0.06,
        w: leftW - metricBoxW - 0.32,
        h: objH - 0.12,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.18,
      }
    );
  });

  // LEFT BOTTOM: KEY HOOK SPOTLIGHT (Copy + Framed Hero Film Visual)
  const hookHeaderY = objStartY + smartObjectives.length * objH + (smartObjectives.length - 1) * objGap + 0.18;
  slide.addText(keyHookHeading, {
    x: leftX,
    y: hookHeaderY,
    w: 2.75,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.8,
    y: hookHeaderY + 0.11,
    w: leftW - 2.8,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const hookCardY = hookHeaderY + 0.28;
  const hookCardH = botY - hookCardY;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: hookCardY,
    w: leftW,
    h: hookCardH,
    rectRadius: 0.14,
    fill: { color: '143C18' },
    line: { color: GOLD_TEXT_HEX, width: 1.8 },
    shadow: CARD_SHADOW,
  });

  const hookImgAreaW = 2.68;
  const hookImgAreaH = Number(((hookImgAreaW * 9) / 16).toFixed(3)); // exact 16:9 = 1.508"
  const hookCopyW = leftW - hookImgAreaW - 0.36;

  slide.addText(
    [
      {
        text: `${keyHook.kicker}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8.8,
          bold: true,
          color: GOLD_TEXT_HEX,
          paraSpaceAfter: 5,
        },
      },
      {
        text: `${keyHook.title}\n\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 13.8,
          bold: true,
          color: C.cream,
          paraSpaceAfter: 4,
        },
      },
      ...keyHook.segments.map((seg) => ({
        text: seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10.6,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? GOLD_TEXT_HEX : 'EBF3DF',
        },
      })),
    ],
    {
      x: leftX + 0.18,
      y: hookCardY + 0.14,
      w: hookCopyW,
      h: hookCardH - 0.28,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.18,
    }
  );

  const hookImgX = leftX + leftW - hookImgAreaW - 0.14;
  const hookImgY = hookCardY + (hookCardH - hookImgAreaH) / 2;
  const hookAsset = await preparePptxImage(keyHook.imageSrc, {
    mode: 'cover',
    targetAspect: 16 / 9,
    maxDimension: 1000,
  });
  slide.addImage({
    data: hookAsset.dataUrl,
    x: hookImgX,
    y: hookImgY,
    w: hookImgAreaW,
    h: hookImgAreaH,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: hookImgX,
    y: hookImgY,
    w: hookImgAreaW,
    h: hookImgAreaH,
    fill: { type: 'none' },
    line: { color: GOLD_TEXT_HEX, width: 1.1, transparency: 25 },
  });

  // RIGHT COLUMN: 3 SUPPORTING ACTIVITIES (Copy Left + Edge-to-Edge 16:9 Visual Right)
  slide.addText(supportingHeading, {
    x: rightX,
    y: topY,
    w: 2.35,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 2.4,
    y: topY + 0.11,
    w: rightW - 2.4,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const supStartY = topY + 0.28;
  const supGap = 0.14;
  const supH = (botY - supStartY - supGap * 2) / 3;
  const supImgW = Number(((supH * 16) / 9).toFixed(3)); // exact 16:9 matching card height
  const supCopyW = rightW - supImgW - 0.34;

  for (let i = 0; i < supportingActivities.length; i++) {
    const act = supportingActivities[i];
    const sy = supStartY + i * (supH + supGap);

    slide.addShape(pptx.ShapeType.roundRect, {
      x: rightX,
      y: sy,
      w: rightW,
      h: supH,
      rectRadius: 0.12,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    slide.addText(
      [
        {
          text: `${act.kicker}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.8,
            bold: true,
            color: C.amber,
            paraSpaceAfter: 4,
          },
        },
        {
          text: `${act.title}\n\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 14.0,
            bold: true,
            color: '18441C',
            paraSpaceAfter: 3,
          },
        },
        ...act.segments.map((seg) => ({
          text: seg.text,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 11.2,
            bold: Boolean(seg.highlight),
            color: seg.highlight ? '18441C' : '2C3326',
          },
        })),
      ],
      {
        x: rightX + 0.18,
        y: sy + 0.1,
        w: supCopyW,
        h: supH - 0.2,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.18,
      }
    );

    const imgX = rightX + rightW - supImgW - 0.04;
    const actImg = await preparePptxImage(act.imageSrc, {
      mode: 'cover',
      targetAspect: 16 / 9,
      maxDimension: 1000,
    });
    slide.addImage({
      data: actImg.dataUrl,
      x: imgX,
      y: sy + 0.03,
      w: supImgW,
      h: supH - 0.06,
    });
  }

  slide.addNotes(
    `PHASE 1: AWARENESS (Months 1 – 3 | Tết & New Year Launch)\n\n` +
      `SMART OBJECTIVES:\n` +
      smartObjectives
        .map(
          (o) =>
            `- [${o.primaryMetric} / ${o.secondaryMetric}] ${o.segments
              .map((s) => s.text)
              .join('')}`
        )
        .join('\n') +
      `\n\nKEY HOOK:\n- ${keyHook.title}: ${keyHook.segments
        .map((s) => s.text)
        .join('')}\n\n` +
      `SUPPORTING ACTIVITIES:\n` +
      supportingActivities
        .map(
          (a) => `- ${a.title}: ${a.segments.map((s) => s.text).join('')}`
        )
        .join('\n')
  );
}

export async function buildSlide15ImcPhase2(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    objectivesHeading,
    keyHooksHeading,
    supportingHeading,
    smartObjectives,
    keyHooks,
    supportingActivities,
  } = SLIDE_15_DATA;

  // Full-bleed botanical emerald background
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.86, h: 0.64 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.22,
    y: 0.2,
    w: 0,
    h: 0.5,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '07\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'IMC', options: { color: C.white, fontSize: 9.8, bold: true } },
    ],
    {
      x: 1.3,
      y: 0.18,
      w: 0.72,
      h: 0.54,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.08,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.08,
      h: 0.68,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Option B 2-Column Layout (44fr Left | 56fr Right)
  const topY = 0.94;
  const botY = SLIDE_H - 0.18;
  const colGap = 0.24;
  const leftW = 5.52;
  const rightW = CONTENT_W - leftW - colGap;
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // LEFT TOP: 3 COMPACT SMART OBJECTIVES
  slide.addText(objectivesHeading, {
    x: leftX,
    y: topY,
    w: 2.0,
    h: 0.2,
    fontFace: FONT_MAIN,
    fontSize: 10.0,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.04,
    y: topY + 0.1,
    w: leftW - 2.04,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const objStartY = topY + 0.25;
  const objH = 0.72;
  const objGap = 0.08;

  smartObjectives.forEach((obj, idx) => {
    const oy = objStartY + idx * (objH + objGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX,
      y: oy,
      w: leftW,
      h: objH,
      rectRadius: 0.09,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    const metricBoxW = 1.42;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX + 0.04,
      y: oy + 0.04,
      w: metricBoxW,
      h: objH - 0.08,
      rectRadius: 0.07,
      fill: { color: '163F1A' },
      line: { type: 'none' },
    });

    slide.addText(
      [
        {
          text: `${obj.primaryMetric}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 15.5, bold: true, color: GOLD_TEXT_HEX },
        },
        {
          text: obj.secondaryMetric.toUpperCase(),
          options: { fontFace: FONT_MAIN, fontSize: 8.2, bold: true, color: C.cream },
        },
      ],
      {
        x: leftX + 0.07,
        y: oy + 0.05,
        w: metricBoxW - 0.06,
        h: objH - 0.1,
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.06,
      }
    );

    slide.addText(
      obj.segments.map((seg) => ({
        text: seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10.4,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? '18441C' : '2C3326',
        },
      })),
      {
        x: leftX + metricBoxW + 0.16,
        y: oy + 0.04,
        w: leftW - metricBoxW - 0.28,
        h: objH - 0.08,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.15,
      }
    );
  });

  // LEFT BOTTOM: 2 STACKED KEY HOOKS (Copy Left + Exact 16:9 Framed Visual Right)
  const hooksHeaderY =
    objStartY + smartObjectives.length * objH + (smartObjectives.length - 1) * objGap + 0.14;
  slide.addText(keyHooksHeading, {
    x: leftX,
    y: hooksHeaderY,
    w: 2.85,
    h: 0.2,
    fontFace: FONT_MAIN,
    fontSize: 10.0,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.9,
    y: hooksHeaderY + 0.1,
    w: leftW - 2.9,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const hooksStartY = hooksHeaderY + 0.25;
  const hookGap = 0.12;
  const hookH = (botY - hooksStartY - hookGap) / 2;
  const hookImgW = 2.4;
  const hookImgH = Number(((hookImgW * 9) / 16).toFixed(3)); // exact 16:9 = 1.350"
  const hookCopyW = leftW - hookImgW - 0.34;

  for (let i = 0; i < keyHooks.length; i++) {
    const hook = keyHooks[i];
    const hy = hooksStartY + i * (hookH + hookGap);

    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX,
      y: hy,
      w: leftW,
      h: hookH,
      rectRadius: 0.12,
      fill: { color: '143C18' },
      line: { color: GOLD_TEXT_HEX, width: 1.6 },
      shadow: CARD_SHADOW,
    });

    slide.addText(
      [
        {
          text: `${hook.kicker}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.2,
            bold: true,
            color: GOLD_TEXT_HEX,
            paraSpaceAfter: 3,
          },
        },
        {
          text: `${hook.title}\n\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 12.2,
            bold: true,
            color: C.cream,
            paraSpaceAfter: 3,
          },
        },
        ...hook.segments.map((seg) => ({
          text: seg.text,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 10.0,
            bold: Boolean(seg.highlight),
            color: seg.highlight ? GOLD_TEXT_HEX : 'EBF3DF',
          },
        })),
      ],
      {
        x: leftX + 0.16,
        y: hy + 0.1,
        w: hookCopyW,
        h: hookH - 0.2,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.15,
      }
    );

    const hImgX = leftX + leftW - hookImgW - 0.12;
    const hImgY = hy + (hookH - hookImgH) / 2;
    const hookAsset = await preparePptxImage(hook.imageSrc, {
      mode: 'cover',
      targetAspect: 16 / 9,
      maxDimension: 1000,
    });
    slide.addImage({
      data: hookAsset.dataUrl,
      x: hImgX,
      y: hImgY,
      w: hookImgW,
      h: hookImgH,
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: hImgX,
      y: hImgY,
      w: hookImgW,
      h: hookImgH,
      fill: { type: 'none' },
      line: { color: GOLD_TEXT_HEX, width: 1.0, transparency: 25 },
    });
  }

  // RIGHT COLUMN: 3 SUPPORTING ACTIVITIES (Copy Left + Edge-to-Edge 16:9 Visual Right)
  slide.addText(supportingHeading, {
    x: rightX,
    y: topY,
    w: 2.35,
    h: 0.2,
    fontFace: FONT_MAIN,
    fontSize: 10.0,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 2.4,
    y: topY + 0.1,
    w: rightW - 2.4,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const supStartY = topY + 0.25;
  const supGap = 0.14;
  const supH = (botY - supStartY - supGap * 2) / 3;
  const supImgW = Number(((supH * 16) / 9).toFixed(3));
  const supCopyW = rightW - supImgW - 0.34;

  for (let i = 0; i < supportingActivities.length; i++) {
    const act = supportingActivities[i];
    const sy = supStartY + i * (supH + supGap);

    slide.addShape(pptx.ShapeType.roundRect, {
      x: rightX,
      y: sy,
      w: rightW,
      h: supH,
      rectRadius: 0.12,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    slide.addText(
      [
        {
          text: `${act.kicker}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.8,
            bold: true,
            color: C.amber,
            paraSpaceAfter: 4,
          },
        },
        {
          text: `${act.title}\n\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 13.8,
            bold: true,
            color: '18441C',
            paraSpaceAfter: 3,
          },
        },
        ...act.segments.map((seg) => ({
          text: seg.text,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 11.2,
            bold: Boolean(seg.highlight),
            color: seg.highlight ? '18441C' : '2C3326',
          },
        })),
      ],
      {
        x: rightX + 0.18,
        y: sy + 0.1,
        w: supCopyW,
        h: supH - 0.2,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.18,
      }
    );

    const imgX = rightX + rightW - supImgW - 0.04;
    const actImg = await preparePptxImage(act.imageSrc, {
      mode: 'cover',
      targetAspect: 16 / 9,
      maxDimension: 1000,
    });
    slide.addImage({
      data: actImg.dataUrl,
      x: imgX,
      y: sy + 0.03,
      w: supImgW,
      h: supH - 0.06,
    });
  }

  slide.addNotes(
    `PHASE 2: ENGAGE (Months 4 – 7 | 30/4 Holiday & Peak Summer)\n\n` +
      `SMART OBJECTIVES:\n` +
      smartObjectives
        .map(
          (o) =>
            `- [${o.primaryMetric} / ${o.secondaryMetric}] ${o.segments
              .map((s) => s.text)
              .join('')}`
        )
        .join('\n') +
      `\n\nKEY HOOKS:\n` +
      keyHooks
        .map((h) => `- ${h.title}: ${h.segments.map((s) => s.text).join('')}`)
        .join('\n') +
      `\n\nSUPPORTING ACTIVITIES:\n` +
      supportingActivities
        .map(
          (a) => `- ${a.title}: ${a.segments.map((s) => s.text).join('')}`
        )
        .join('\n')
  );
}

export async function buildSlide16ImcPhase3(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    objectivesHeading,
    keyHookHeading,
    supportingHeading,
    smartObjectives,
    keyHook,
    supportingActivities,
  } = SLIDE_16_DATA;

  // Full-bleed botanical emerald background
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 64 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.86, h: 0.64 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.22,
    y: 0.2,
    w: 0,
    h: 0.5,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '07\n', options: { color: C.cream, fontSize: 10.5, bold: true } },
      { text: 'IMC', options: { color: C.white, fontSize: 9.8, bold: true } },
    ],
    {
      x: 1.3,
      y: 0.18,
      w: 0.72,
      h: 0.54,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix} `,
        options: { fontFace: FONT_MAIN, fontSize: 17.0, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: actionTitleBody,
        options: { fontFace: FONT_MAIN, fontSize: 17.0, bold: true, color: C.cream },
      },
    ],
    {
      x: 2.08,
      y: 0.12,
      w: SLIDE_W - MARGIN_X - 2.08,
      h: 0.68,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.8,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Option B 2-Column Layout (44fr Left | 56fr Right)
  const topY = 0.94;
  const botY = SLIDE_H - 0.18;
  const colGap = 0.24;
  const leftW = 5.52;
  const rightW = CONTENT_W - leftW - colGap; // ~7.013"
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // LEFT TOP: 3 SMART OBJECTIVES
  slide.addText(objectivesHeading, {
    x: leftX,
    y: topY,
    w: 2.0,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.04,
    y: topY + 0.11,
    w: leftW - 2.04,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const objStartY = topY + 0.28;
  const objH = 0.92;
  const objGap = 0.1;

  smartObjectives.forEach((obj, idx) => {
    const oy = objStartY + idx * (objH + objGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX,
      y: oy,
      w: leftW,
      h: objH,
      rectRadius: 0.1,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    const metricBoxW = 1.42;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: leftX + 0.04,
      y: oy + 0.04,
      w: metricBoxW,
      h: objH - 0.08,
      rectRadius: 0.08,
      fill: { color: '163F1A' },
      line: { type: 'none' },
    });

    slide.addText(
      [
        {
          text: `${obj.primaryMetric}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 17.5, bold: true, color: GOLD_TEXT_HEX },
        },
        {
          text: obj.secondaryMetric.toUpperCase(),
          options: { fontFace: FONT_MAIN, fontSize: 8.2, bold: true, color: C.cream },
        },
      ],
      {
        x: leftX + 0.07,
        y: oy + 0.06,
        w: metricBoxW - 0.06,
        h: objH - 0.12,
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.08,
      }
    );

    slide.addText(
      obj.segments.map((seg) => ({
        text: seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10.9,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? '18441C' : '2C3326',
        },
      })),
      {
        x: leftX + metricBoxW + 0.16,
        y: oy + 0.06,
        w: leftW - metricBoxW - 0.3,
        h: objH - 0.12,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.16,
      }
    );
  });

  // LEFT BOTTOM: KEY HOOK SPOTLIGHT (Copy + Exact 16:9 Hero Visual)
  const hookHeaderY =
    objStartY + smartObjectives.length * objH + (smartObjectives.length - 1) * objGap + 0.18;
  slide.addText(keyHookHeading, {
    x: leftX,
    y: hookHeaderY,
    w: 2.75,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 2.8,
    y: hookHeaderY + 0.11,
    w: leftW - 2.8,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const hookCardY = hookHeaderY + 0.28;
  const hookCardH = botY - hookCardY;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: hookCardY,
    w: leftW,
    h: hookCardH,
    rectRadius: 0.14,
    fill: { color: '143C18' },
    line: { color: GOLD_TEXT_HEX, width: 1.8 },
    shadow: CARD_SHADOW,
  });

  const hookImgAreaW = 2.68;
  const hookImgAreaH = Number(((hookImgAreaW * 9) / 16).toFixed(3));
  const hookCopyW = leftW - hookImgAreaW - 0.36;

  slide.addText(
    [
      {
        text: `${keyHook.kicker}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8.8,
          bold: true,
          color: GOLD_TEXT_HEX,
          paraSpaceAfter: 5,
        },
      },
      {
        text: `${keyHook.title}\n\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 13.6,
          bold: true,
          color: C.cream,
          paraSpaceAfter: 4,
        },
      },
      ...keyHook.segments.map((seg) => ({
        text: seg.text,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 10.4,
          bold: Boolean(seg.highlight),
          color: seg.highlight ? GOLD_TEXT_HEX : 'EBF3DF',
        },
      })),
    ],
    {
      x: leftX + 0.18,
      y: hookCardY + 0.14,
      w: hookCopyW,
      h: hookCardH - 0.28,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.18,
    }
  );

  const hookImgX = leftX + leftW - hookImgAreaW - 0.14;
  const hookImgY = hookCardY + (hookCardH - hookImgAreaH) / 2;
  const hookAsset = await preparePptxImage(keyHook.imageSrc, {
    mode: 'cover',
    targetAspect: 16 / 9,
    maxDimension: 1000,
  });
  slide.addImage({
    data: hookAsset.dataUrl,
    x: hookImgX,
    y: hookImgY,
    w: hookImgAreaW,
    h: hookImgAreaH,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: hookImgX,
    y: hookImgY,
    w: hookImgAreaW,
    h: hookImgAreaH,
    fill: { type: 'none' },
    line: { color: GOLD_TEXT_HEX, width: 1.1, transparency: 25 },
  });

  // RIGHT COLUMN: 3 SUPPORTING ACTIVITIES (Copy Left + Edge-to-Edge 16:9 Visual Right)
  slide.addText(supportingHeading, {
    x: rightX,
    y: topY,
    w: 2.35,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: GOLD_TEXT_HEX,
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: rightX + 2.4,
    y: topY + 0.11,
    w: rightW - 2.4,
    h: 0,
    line: { color: GOLD_TEXT_HEX, width: 0.85, transparency: 55 },
  });

  const supStartY = topY + 0.28;
  const supGap = 0.14;
  const supH = (botY - supStartY - supGap * 2) / 3;
  const supImgW = Number(((supH * 16) / 9).toFixed(3));
  const supCopyW = rightW - supImgW - 0.34;

  for (let i = 0; i < supportingActivities.length; i++) {
    const act = supportingActivities[i];
    const sy = supStartY + i * (supH + supGap);

    slide.addShape(pptx.ShapeType.roundRect, {
      x: rightX,
      y: sy,
      w: rightW,
      h: supH,
      rectRadius: 0.12,
      fill: { color: C.sandTint },
      line: { color: 'C6BBA6', width: 1 },
      shadow: CARD_SHADOW,
    });

    slide.addText(
      [
        {
          text: `${act.kicker}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.8,
            bold: true,
            color: C.amber,
            paraSpaceAfter: 4,
          },
        },
        {
          text: `${act.title}\n\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 13.4,
            bold: true,
            color: '18441C',
            paraSpaceAfter: 3,
          },
        },
        ...act.segments.map((seg) => ({
          text: seg.text,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 10.8,
            bold: Boolean(seg.highlight),
            color: seg.highlight ? '18441C' : '2C3326',
          },
        })),
      ],
      {
        x: rightX + 0.18,
        y: sy + 0.1,
        w: supCopyW,
        h: supH - 0.2,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.17,
      }
    );

    const imgX = rightX + rightW - supImgW - 0.04;
    const actImg = await preparePptxImage(act.imageSrc, {
      mode: 'cover',
      targetAspect: 16 / 9,
      maxDimension: 1000,
    });
    slide.addImage({
      data: actImg.dataUrl,
      x: imgX,
      y: sy + 0.03,
      w: supImgW,
      h: supH - 0.06,
    });
  }

  slide.addNotes(
    `PHASE 3: AMPLIFY (Months 8 – 12 | 2/9 National Day, Mid-Autumn & Autumn Cốm)\n\n` +
      `SMART OBJECTIVES:\n` +
      smartObjectives
        .map(
          (o) =>
            `- [${o.primaryMetric} / ${o.secondaryMetric}] ${o.segments
              .map((s) => s.text)
              .join('')}`
        )
        .join('\n') +
      `\n\nKEY HOOK:\n- ${keyHook.title}: ${keyHook.segments
        .map((s) => s.text)
        .join('')}\n\n` +
      `SUPPORTING ACTIVITIES:\n` +
      supportingActivities
        .map(
          (a) => `- ${a.title}: ${a.segments.map((s) => s.text).join('')}`
        )
        .join('\n')
  );
}

export async function buildSlide17BudgetAllocation(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();

  const {
    actionTitlePrefix,
    actionTitleBody,
    headerLogoSrc,
    botanicalBgSrc,
    headerTotals,
    groupHeaders,
    columns,
  } = SLIDE_17_DATA;

  const imcColumns = columns.filter((col) => col.group === 'imc');
  const opsColumn = columns.find((col) => col.group === 'ops');

  // Full-bleed botanical emerald background artwork
  slide.background = { color: '113819' };
  const bgAsset = await preparePptxImage(botanicalBgSrc, {
    mode: 'cover',
    targetAspect: SLIDE_W / SLIDE_H,
    maxDimension: 1800,
  });
  slide.addImage({
    data: bgAsset.dataUrl,
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: SLIDE_W,
    h: SLIDE_H,
    fill: { color: '0A220E', transparency: 56 },
    line: { type: 'none' },
  });

  // Top Header Chrome
  const whiteLogo = await preparePptxImage(headerLogoSrc, {
    mode: 'contain',
    maxDimension: 700,
  });
  const logoRect = fitContainRect(
    { x: MARGIN_X, y: 0.14, w: 0.88, h: 0.64 },
    whiteLogo.width,
    whiteLogo.height
  );
  slide.addImage({ data: whiteLogo.dataUrl, ...logoRect });

  slide.addShape(pptx.ShapeType.line, {
    x: 1.24,
    y: 0.21,
    w: 0,
    h: 0.5,
    line: { color: C.cream, width: 1, transparency: 55 },
  });

  slide.addText(
    [
      { text: '08\n', options: { color: C.cream, fontSize: 10.2, bold: true } },
      { text: 'BUDGET', options: { color: C.white, fontSize: 9.6, bold: true } },
    ],
    {
      x: 1.32,
      y: 0.18,
      w: 0.82,
      h: 0.56,
      fontFace: FONT_MAIN,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
    }
  );

  slide.addText(
    [
      {
        text: `${actionTitlePrefix}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 13.5,
          bold: true,
          color: GOLD_TEXT_HEX,
        },
      },
      {
        text: actionTitleBody,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 15.5,
          bold: true,
          color: C.cream,
        },
      },
    ],
    {
      x: 2.2,
      y: 0.12,
      w: 5.55,
      h: 0.72,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.08,
      shadow: {
        type: 'outer',
        color: '0A200E',
        blur: 0,
        offset: 1.6,
        angle: 45,
        opacity: 0.9,
      },
    }
  );

  // Dual Header Totals Badge (Right)
  const badgeX = 7.86;
  const badgeY = 0.14;
  const badgeW = SLIDE_W - MARGIN_X - badgeX; // ~5.173"
  const badgeH = 0.68;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: badgeX,
    y: badgeY,
    w: badgeW,
    h: badgeH,
    rectRadius: 0.1,
    fill: { color: '0D2910' },
    line: { color: GOLD_TEXT_HEX, width: 1.3 },
    shadow: CARD_SHADOW,
  });

  slide.addText(
    [
      {
        text: `${headerTotals.imcLabel}: `,
        options: { fontFace: FONT_MAIN, fontSize: 9.2, bold: true, color: 'EBF3DF' },
      },
      {
        text: `${headerTotals.imcValue} `,
        options: { fontFace: FONT_MAIN, fontSize: 9.6, bold: true, color: C.cream },
      },
      {
        text: '+ ',
        options: { fontFace: FONT_MAIN, fontSize: 9.6, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: `${headerTotals.opsLabel}: `,
        options: { fontFace: FONT_MAIN, fontSize: 9.2, bold: true, color: 'EBF3DF' },
      },
      {
        text: `${headerTotals.opsValue} `,
        options: { fontFace: FONT_MAIN, fontSize: 9.6, bold: true, color: GOLD_TEXT_HEX },
      },
      {
        text: '→ ',
        options: { fontFace: FONT_MAIN, fontSize: 9.6, bold: true, color: C.cream },
      },
      {
        text: `${headerTotals.totalLabel}: ${headerTotals.totalValue}`,
        options: { fontFace: FONT_MAIN, fontSize: 10.4, bold: true, color: GOLD_TEXT_HEX },
      },
    ],
    {
      x: badgeX + 0.1,
      y: badgeY + 0.06,
      w: badgeW - 0.2,
      h: 0.34,
      align: 'right',
      valign: 'middle',
      margin: 0,
    }
  );

  slide.addText(
    `${headerTotals.capNote}  ·  Pure Cost Allocation (No Sales Forecast)`,
    {
      x: badgeX + 0.1,
      y: badgeY + 0.38,
      w: badgeW - 0.2,
      h: 0.24,
      fontFace: FONT_MAIN,
      fontSize: 8.2,
      bold: true,
      color: 'D6E5CE',
      align: 'right',
      valign: 'middle',
      margin: 0,
    }
  );

  // =========================================================================
  // 4-COLUMN GROUPED LEDGER STAGE (Left 73.5% IMC Zone | Right 26.5% Ops Zone)
  // =========================================================================
  const topY = 0.94;
  const botY = SLIDE_H - 0.18;
  const bodyH = botY - topY; // 6.38"
  const zoneGap = 0.16;
  const imcZoneX = MARGIN_X;
  const imcZoneW = 9.28;
  const opsZoneX = imcZoneX + imcZoneW + zoneGap;
  const opsZoneW = SLIDE_W - MARGIN_X - opsZoneX; // ~3.293"

  // Helper to draw a Budget Ledger Column
  const drawBudgetColumn = (
    col: (typeof columns)[number],
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    const isOps = col.group === 'ops';

    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y,
      w,
      h,
      rectRadius: 0.1,
      fill: { color: isOps ? '163F1A' : 'FAF6EE' },
      line: {
        color: isOps ? GOLD_TEXT_HEX : 'C6BBA6',
        width: 1,
        transparency: isOps ? 45 : 0,
      },
    });

    const padX = 0.11;
    const innerW = w - padX * 2;

    // Column Header Banner
    const bannerY = y + 0.1;
    const bannerH = 0.44;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + padX,
      y: bannerY,
      w: innerW,
      h: bannerH,
      rectRadius: 0.06,
      fill: { color: isOps ? 'D29D34' : 'B86A14' },
      line: { type: 'none' },
    });
    slide.addText(
      [
        {
          text: `${col.headerTitle}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 10.6,
            bold: true,
            color: isOps ? '112A13' : C.cream,
          },
        },
        {
          text: col.headerSubtitle,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.2,
            bold: true,
            color: isOps ? '1D3A1E' : 'FDECCB',
          },
        },
      ],
      {
        x: x + padX + 0.04,
        y: bannerY + 0.02,
        w: innerW - 0.08,
        h: bannerH - 0.04,
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.06,
      }
    );

    // Subheader Row: Activities / Expenses | Budget
    const subY = bannerY + bannerH + 0.08;
    const subH = 0.24;
    const colGap = 0.08;
    const leftCellW = (innerW - colGap) * 0.55;
    const rightCellW = innerW - colGap - leftCellW;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + padX,
      y: subY,
      w: leftCellW,
      h: subH,
      rectRadius: 0.04,
      fill: { color: isOps ? '0D2910' : 'D7AE5A' },
      line: isOps ? { color: GOLD_TEXT_HEX, width: 0.75, transparency: 35 } : { type: 'none' },
    });
    slide.addText(col.activityHeaderLabel.toUpperCase(), {
      x: x + padX,
      y: subY,
      w: leftCellW,
      h: subH,
      fontFace: FONT_MAIN,
      fontSize: 8.2,
      bold: true,
      color: isOps ? GOLD_TEXT_HEX : '172A18',
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + padX + leftCellW + colGap,
      y: subY,
      w: rightCellW,
      h: subH,
      rectRadius: 0.04,
      fill: { color: isOps ? '0D2910' : 'D7AE5A' },
      line: isOps ? { color: GOLD_TEXT_HEX, width: 0.75, transparency: 35 } : { type: 'none' },
    });
    slide.addText(col.amountHeaderLabel.toUpperCase(), {
      x: x + padX + leftCellW + colGap,
      y: subY,
      w: rightCellW,
      h: subH,
      fontFace: FONT_MAIN,
      fontSize: 8.2,
      bold: true,
      color: isOps ? GOLD_TEXT_HEX : '172A18',
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    // Rows Area (scales proportionally to fill column height)
    const rowsTopY = subY + subH + 0.09;
    const footerH = 0.62;
    const rowsAvailH = y + h - footerH - rowsTopY - 0.06;
    const rowStep = rowsAvailH / col.rows.length;
    const rowH = Math.min(0.62, rowStep - 0.08);

    col.rows.forEach((row, idx) => {
      const ry = rowsTopY + idx * rowStep;
      const isReserve = Boolean(row.isReserve);

      // Left Cell (Activity / Expense)
      slide.addShape(pptx.ShapeType.roundRect, {
        x: x + padX,
        y: ry,
        w: leftCellW,
        h: rowH,
        rectRadius: 0.05,
        fill: { color: isReserve ? 'FFF5E0' : isOps ? 'F5EFE4' : 'FFFFFF' },
        line: {
          color: isReserve ? 'B86A14' : isOps ? 'C9BEA7' : 'B7A98E',
          width: 0.85,
          dashType: isReserve ? 'dash' : 'solid',
        },
      });
      slide.addText(row.label, {
        x: x + padX + 0.05,
        y: ry,
        w: leftCellW - 0.1,
        h: rowH,
        fontFace: FONT_MAIN,
        fontSize: isOps ? 9.6 : 9.1,
        bold: true,
        color: isReserve ? '5C3105' : '1F2419',
        align: 'center',
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.06,
      });

      // Right Cell (Budget)
      slide.addShape(pptx.ShapeType.roundRect, {
        x: x + padX + leftCellW + colGap,
        y: ry,
        w: rightCellW,
        h: rowH,
        rectRadius: 0.05,
        fill: { color: isReserve ? '9E570E' : isOps ? '0A220D' : '163F1A' },
        line: {
          color: isReserve ? '8A4A0B' : isOps ? GOLD_TEXT_HEX : '123315',
          width: 0.85,
          transparency: isOps && !isReserve ? 35 : 0,
        },
      });
      slide.addText(row.amountDisplay, {
        x: x + padX + leftCellW + colGap + 0.04,
        y: ry,
        w: rightCellW - 0.08,
        h: rowH,
        fontFace: FONT_MAIN,
        fontSize: isOps ? 9.8 : 9.2,
        bold: true,
        color: isOps && !isReserve ? GOLD_TEXT_HEX : C.cream,
        align: 'center',
        valign: 'middle',
        margin: 0,
      });
    });

    // Footer: % Share Left + Hairline + Subtotal Right + Meta Line
    const footY = y + h - footerH;
    slide.addText(col.shareOfTotal, {
      x: x + padX,
      y: footY + 0.08,
      w: innerW * 0.38,
      h: 0.3,
      fontFace: FONT_MAIN,
      fontSize: 13.4,
      bold: true,
      color: isOps ? GOLD_TEXT_HEX : '163F1A',
      valign: 'bottom',
      margin: 0,
    });

    const lineStartX = x + padX + innerW * 0.4;
    const lineW = innerW * 0.6;
    slide.addShape(pptx.ShapeType.line, {
      x: lineStartX,
      y: footY + 0.08,
      w: lineW,
      h: 0,
      line: { color: isOps ? GOLD_TEXT_HEX : '1F2419', width: 1.5 },
    });

    slide.addText(col.subtotalDisplay, {
      x: lineStartX - 0.1,
      y: footY + 0.12,
      w: lineW + 0.1,
      h: 0.26,
      fontFace: FONT_MAIN,
      fontSize: 11.8,
      bold: true,
      color: isOps ? C.cream : '111810',
      align: 'right',
      valign: 'middle',
      margin: 0,
    });

    slide.addText(col.footerMeta, {
      x: x + padX,
      y: footY + 0.39,
      w: innerW,
      h: 0.18,
      fontFace: FONT_MAIN,
      fontSize: 7.7,
      bold: true,
      color: isOps ? 'D6E5CE' : '555C4E',
      align: 'right',
      valign: 'middle',
      margin: 0,
    });
  };

  // LEFT GROUPED FRAME: IMC MARKETING EXECUTION (3 COLUMNS)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: imcZoneX,
    y: topY,
    w: imcZoneW,
    h: bodyH,
    rectRadius: 0.14,
    fill: { color: 'EDE2CD' },
    line: { color: 'C8B898', width: 1.5 },
    shadow: CARD_SHADOW,
  });

  slide.addText(groupHeaders.imcTitle, {
    x: imcZoneX + 0.16,
    y: topY + 0.08,
    w: 5.5,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 10.8,
    bold: true,
    color: '163F1A',
    valign: 'middle',
    margin: 0,
  });
  slide.addText(groupHeaders.imcMeta, {
    x: imcZoneX + 5.3,
    y: topY + 0.08,
    w: imcZoneW - 5.46,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 8.4,
    bold: true,
    color: '4B5243',
    align: 'right',
    valign: 'middle',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: imcZoneX + 0.16,
    y: topY + 0.38,
    w: imcZoneW - 0.32,
    h: 0,
    line: { color: '163F1A', width: 1.4 },
  });

  const imcColPad = 0.15;
  const imcColGap = 0.13;
  const imcColW = (imcZoneW - imcColPad * 2 - imcColGap * 2) / 3;
  const imcColY = topY + 0.46;
  const imcColH = bodyH - 0.58;

  imcColumns.forEach((col, idx) => {
    const cx = imcZoneX + imcColPad + idx * (imcColW + imcColGap);
    drawBudgetColumn(col, cx, imcColY, imcColW, imcColH);
  });

  // RIGHT GROUPED FRAME: OPERATIONS, R&D & LOGISTICS (1 COLUMN)
  if (opsColumn) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: opsZoneX,
      y: topY,
      w: opsZoneW,
      h: bodyH,
      rectRadius: 0.14,
      fill: { color: '113516' },
      line: { color: GOLD_TEXT_HEX, width: 1.5 },
      shadow: CARD_SHADOW,
    });

    slide.addText(
      [
        {
          text: `${groupHeaders.opsTitle}\n`,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 9.1,
            bold: true,
            color: GOLD_TEXT_HEX,
          },
        },
        {
          text: groupHeaders.opsMeta,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.1,
            bold: true,
            color: 'EBF3DF',
          },
        },
      ],
      {
        x: opsZoneX + 0.14,
        y: topY + 0.06,
        w: opsZoneW - 0.28,
        h: 0.36,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.06,
      }
    );

    slide.addShape(pptx.ShapeType.line, {
      x: opsZoneX + 0.14,
      y: topY + 0.44,
      w: opsZoneW - 0.28,
      h: 0,
      line: { color: GOLD_TEXT_HEX, width: 1.2 },
    });

    drawBudgetColumn(
      opsColumn,
      opsZoneX + 0.14,
      topY + 0.52,
      opsZoneW - 0.28,
      bodyH - 0.64
    );
  }

  // Detailed Presenter Notes with all itemized scopes
  const notesText = columns
    .map((col) => {
      const rowLines = col.rows
        .map((r) => {
          const itemList = r.details
            .map((d) => `    * ${d.item} [${d.timing} | ${d.qtySpec}] = ${d.total}`)
            .join('\n');
          return `  - ${r.label}: ${r.amountDisplay}\n${itemList}`;
        })
        .join('\n');
      return `${col.headerTitle} (${col.headerSubtitle}) — ${col.subtotalDisplay} (${col.shareOfTotal})\n${rowLines}`;
    })
    .join('\n\n');

  slide.addNotes(
    `BUDGET ALLOCATION SUMMARY\nIMC Plan: ${headerTotals.imcValue} + Ops & Risk: ${headerTotals.opsValue} = Total: ${headerTotals.totalValue}\n(${headerTotals.capNote})\n\n${notesText}`
  );
}






