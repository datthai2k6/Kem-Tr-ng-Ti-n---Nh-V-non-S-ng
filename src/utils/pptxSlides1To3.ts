import type PptxGenJS from 'pptxgenjs';
import {
  SLIDE_0_COVER_DATA,
  SLIDE_1_DATA,
  SLIDE_2_DATA,
  SLIDE_3_DATA,
  type SegmentDetail,
  type SegmentId,
} from '../data/deckData';
import { fitContainRect, preparePptxImage } from './pptxAssets';
import {
  addKeyTakeawayBanner,
  C,
  CARD_SHADOW,
  CONTENT_W,
  FONT_CONDENSED,
  FONT_MAIN,
  FONT_SCRIPT,
  initSlideChrome,
  MARGIN_X,
  SLIDE_H,
  SLIDE_W,
} from './pptxShared';

function stripHash(hex: string): string {
  return hex.replace('#', '').toUpperCase();
}

export async function buildSlide0Cover(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  const { courseMeta, logoSrc, botanicalBgSrc, poeticLine } = SLIDE_0_COVER_DATA;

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

  // Top quiet course & project attribution line
  slide.addText(courseMeta.toUpperCase(), {
    x: 0.6,
    y: 0.34,
    w: SLIDE_W - 1.2,
    h: 0.34,
    fontFace: FONT_MAIN,
    fontSize: 10.8,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
    charSpacing: 1.4,
  });

  // Enclosed double-lined heritage gold & emerald arch centerpiece
  const archW = 6.2;
  const archH = 4.45;
  const archX = (SLIDE_W - archW) / 2;
  const archY = 0.96;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: archX,
    y: archY,
    w: archW,
    h: archH,
    rectRadius: 1.9,
    fill: { color: '133917' },
    line: { color: 'F3C45B', width: 1.8 },
    shadow: CARD_SHADOW,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: archX + 0.1,
    y: archY + 0.1,
    w: archW - 0.2,
    h: archH - 0.2,
    rectRadius: 1.82,
    fill: { type: 'none' },
    line: { color: C.cream, width: 0.9, transparency: 62 },
  });

  // Top apex gold diamond emblem
  slide.addShape(pptx.ShapeType.diamond, {
    x: SLIDE_W / 2 - 0.1,
    y: archY + 0.22,
    w: 0.2,
    h: 0.2,
    fill: { color: 'F3C45B', transparency: 40 },
    line: { color: 'F3C45B', width: 1.2 },
  });

  // Original untouched gold logo PNG inside arch
  const logoAsset = await preparePptxImage(logoSrc, {
    mode: 'contain',
    trimTransparent: true,
    maxDimension: 1600,
  });
  const logoRect = fitContainRect(
    {
      x: archX + 0.65,
      y: archY + 0.68,
      w: archW - 1.3,
      h: archH - 1.12,
    },
    logoAsset.width,
    logoAsset.height
  );
  slide.addImage({ data: logoAsset.dataUrl, ...logoRect });

  // Poetic line directly below arch in script font (no prefix label)
  slide.addText(poeticLine, {
    x: 0.8,
    y: 5.78,
    w: SLIDE_W - 1.6,
    h: 0.92,
    fontFace: FONT_SCRIPT,
    fontSize: 32,
    bold: true,
    color: C.cream,
    align: 'center',
    valign: 'middle',
    margin: 0,
    shadow: {
      type: 'outer',
      color: '08160A',
      blur: 0,
      offset: 1.8,
      angle: 45,
      opacity: 0.9,
    },
  });

  slide.addNotes(`${courseMeta}\n\n${poeticLine}`);
}

export async function buildSlide1MarketOverview(
  pptx: PptxGenJS,
  selectedSegment: SegmentId = 'impulse'
): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '01',
    'Market',
    'Overview',
    SLIDE_1_DATA.actionTitle,
    20.5
  );

  const topY = 0.98;
  const colH = 5.36;
  const gap = 0.2;
  const col1W = (CONTENT_W - gap * 2) * 0.3;
  const col2W = (CONTENT_W - gap * 2) * 0.32;
  const col3W = CONTENT_W - gap * 2 - col1W - col2W;

  const col1X = MARGIN_X;
  const col2X = col1X + col1W + gap;
  const col3X = col2X + col2W + gap;

  // =========================================================================
  // COLUMN 1: 1.1 Market Size ($M)
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col1X,
    y: topY,
    w: col1W,
    h: colH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('1.1 Market Size ($M)', {
    x: col1X + 0.18,
    y: topY + 0.14,
    w: 2.1,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(SLIDE_1_DATA.marketGrowthSource, {
    x: col1X + col1W - 1.65,
    y: topY + 0.16,
    w: 1.48,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  // Native editable Bar Chart ($276.0M vs $423.4M)
  slide.addChart(
    pptx.ChartType.bar,
    [
      {
        name: 'Market Size ($M)',
        labels: SLIDE_1_DATA.marketGrowth.map((d) => d.year),
        values: SLIDE_1_DATA.marketGrowth.map((d) => d.value),
      },
    ],
    {
      x: col1X + 0.16,
      y: topY + 0.56,
      w: col1W - 0.32,
      h: 3.36,
      barDir: 'col',
      barGrouping: 'clustered',
      barGapWidthPct: 68,
      chartColors: [C.green, C.deep],
      showLegend: false,
      showTitle: false,
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelFormatCode: '$0.0"M"',
      dataLabelFontFace: FONT_MAIN,
      dataLabelFontSize: 13,
      dataLabelFontBold: true,
      dataLabelColor: C.ink,
      valAxisHidden: true,
      valAxisMinVal: 0,
      valAxisMaxVal: 510,
      valGridLine: { style: 'none' },
      catGridLine: { style: 'none' },
      catAxisLineColor: C.line,
      catAxisLineSize: 1.5,
      catAxisLabelFontFace: FONT_MAIN,
      catAxisLabelFontSize: 12,
      catAxisLabelFontBold: true,
      catAxisLabelColor: C.ink,
      plotArea: { fill: { color: C.paper } },
    }
  );

  // Diagonal Trend Arrow & Editable CAGR Badge
  slide.addShape(pptx.ShapeType.line, {
    x: col1X + 1.05,
    y: topY + 1.98,
    w: 1.48,
    h: 0.62,
    flipV: true,
    line: {
      color: C.ink,
      width: 2,
      endArrowType: 'triangle',
    },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col1X + 1.15,
    y: topY + 2.02,
    w: 1.38,
    h: 0.34,
    rectRadius: 0.08,
    rotate: 338,
    fill: { color: C.cream },
    line: { color: C.deep, width: 0.8 },
  });
  slide.addText('CAGR = 7.39%', {
    x: col1X + 1.15,
    y: topY + 2.02,
    w: 1.38,
    h: 0.34,
    rotate: 338,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: C.ink,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  // Kraft Growth Phase Normalization Box
  const kraftY = topY + colH - 1.24;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col1X + 0.16,
    y: kraftY,
    w: col1W - 0.32,
    h: 1.08,
    rectRadius: 0.12,
    fill: { color: C.kraft },
    line: { color: C.line, width: 0.8 },
  });

  const phaseW = (col1W - 0.56) / 2;
  SLIDE_1_DATA.growthPhases.forEach((phase, i) => {
    const px = col1X + 0.24 + i * (phaseW + 0.16);
    if (i === 1) {
      slide.addShape(pptx.ShapeType.line, {
        x: px - 0.08,
        y: kraftY + 0.12,
        w: 0,
        h: 0.84,
        line: { color: C.agedKraft, width: 1 },
      });
    }
    slide.addText(
      [
        {
          text: `${phase.period}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 9, bold: true, color: C.muted },
        },
        {
          text: `${phase.cagr}\n`,
          options: {
            fontFace: FONT_CONDENSED,
            fontSize: 17,
            color: i === 0 ? C.ink : C.deep,
          },
        },
        {
          text: phase.note,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 8.5,
            bold: true,
            color: C.forest,
          },
        },
      ],
      {
        x: px,
        y: kraftY + 0.08,
        w: phaseW,
        h: 0.92,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.08,
      }
    );
  });

  // =========================================================================
  // COLUMN 2: Segment Breakdown
  // =========================================================================
  const activeSegment: SegmentDetail = SLIDE_1_DATA.segments[selectedSegment];
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col2X,
    y: topY,
    w: col2W,
    h: colH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('Segment Breakdown', {
    x: col2X + 0.18,
    y: topY + 0.14,
    w: 1.9,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });

  // Segmented Control Pills (Impulse / Take-Home)
  const segTrackX = col2X + 1.84;
  const segTrackW = col2W - 2.02;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: segTrackX,
    y: topY + 0.12,
    w: segTrackW,
    h: 0.32,
    rectRadius: 0.08,
    fill: { color: C.kraft },
    line: { type: 'none' },
  });
  (['impulse', 'take-home'] as SegmentId[]).forEach((segId, idx) => {
    const seg = SLIDE_1_DATA.segments[segId];
    const isSel = segId === selectedSegment;
    const btnW = (segTrackW - 0.12) / 2;
    const btnX = segTrackX + 0.04 + idx * (btnW + 0.04);
    if (isSel) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: btnX,
        y: topY + 0.15,
        w: btnW,
        h: 0.26,
        rectRadius: 0.06,
        fill: { color: C.deep },
        line: { type: 'none' },
      });
    }
    slide.addText(seg.label, {
      x: btnX,
      y: topY + 0.15,
      w: btnW,
      h: 0.26,
      fontFace: FONT_MAIN,
      fontSize: 7.8,
      bold: true,
      color: isSel ? C.cream : C.ink,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  });

  // Main Segment Doughnut Chart + Legend
  const segChartX = col2X + 0.16;
  const segChartY = topY + 0.56;
  const segChartSize = 1.62;
  slide.addChart(
    pptx.ChartType.doughnut,
    [
      {
        name: 'Segment Share',
        labels: SLIDE_1_DATA.segmentPieData.map((d) => d.name),
        values: SLIDE_1_DATA.segmentPieData.map((d) => d.value),
      },
    ],
    {
      x: segChartX,
      y: segChartY,
      w: segChartSize,
      h: segChartSize,
      holeSize: 56,
      firstSliceAng: 0,
      chartColors: SLIDE_1_DATA.segmentPieData.map((d) => stripHash(d.color)),
      dataBorder: { pt: 1.5, color: C.paper },
      showLegend: false,
      showLabel: false,
      showPercent: false,
      showValue: false,
      showTitle: false,
    }
  );
  slide.addText(
    [
      {
        text: `${activeSegment.shareDisplay}\n`,
        options: { fontFace: FONT_CONDENSED, fontSize: 18, color: C.ink },
      },
      {
        text: activeSegment.cagr,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8.5,
          bold: true,
          color: C.deep,
        },
      },
    ],
    {
      x: segChartX + 0.26,
      y: segChartY + 0.36,
      w: segChartSize - 0.52,
      h: segChartSize - 0.72,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.0,
    }
  );

  // Segment Legend Rows
  const legX = segChartX + segChartSize + 0.12;
  const legW = col2W - segChartSize - 0.44;
  SLIDE_1_DATA.segmentPieData.forEach((item, idx) => {
    const rowY = segChartY + 0.12 + idx * 0.48;
    const isAct = item.id === selectedSegment;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: legX,
      y: rowY,
      w: legW,
      h: 0.4,
      rectRadius: 0.08,
      fill: isAct ? { color: C.cream } : { type: 'none' },
      line: isAct ? { color: C.deep, width: 0.8 } : { type: 'none' },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: legX + 0.1,
      y: rowY + 0.14,
      w: 0.12,
      h: 0.12,
      fill: { color: stripHash(item.color) },
      line: { type: 'none' },
    });
    slide.addText(item.name, {
      x: legX + 0.26,
      y: rowY,
      w: legW - 0.8,
      h: 0.4,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: C.ink,
      valign: 'middle',
      margin: 0,
    });
    slide.addText(`~${item.value}%`, {
      x: legX + legW - 0.56,
      y: rowY,
      w: 0.48,
      h: 0.4,
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: C.ink,
      align: 'right',
      valign: 'middle',
      margin: 0,
    });
  });

  // Active Segment Detail Card
  const segCardY = topY + 2.3;
  const segCardH = colH - 2.46;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col2X + 0.16,
    y: segCardY,
    w: col2W - 0.32,
    h: segCardH,
    rectRadius: 0.12,
    fill: { color: C.cream },
    line: { color: C.line, width: 0.8 },
  });

  slide.addText(activeSegment.title, {
    x: col2X + 0.28,
    y: segCardY + 0.1,
    w: 2.3,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 12,
    bold: true,
    color: C.deep,
    margin: 0,
  });
  slide.addText(activeSegment.cagr, {
    x: col2X + col2W - 1.38,
    y: segCardY + 0.12,
    w: 1.08,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: C.ink,
    align: 'right',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: col2X + 0.28,
    y: segCardY + 0.44,
    w: col2W - 0.56,
    h: 0,
    line: { color: C.line, width: 0.8 },
  });

  // Drivers bullet list
  slide.addText(
    activeSegment.drivers.map((drv) => ({
      text: drv,
      options: {
        bullet: { code: '25AA', indent: 10 },
        fontFace: FONT_MAIN,
        fontSize: 10.5,
        bold: true,
        color: C.ink,
        breakLine: true,
      },
    })),
    {
      x: col2X + 0.26,
      y: segCardY + 0.54,
      w: col2W - 1.72,
      h: segCardH - 0.98,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.25,
    }
  );

  // Product Sticker(s) on Right of Detail Card
  const prodAreaX = col2X + col2W - 1.44;
  const prodAreaY = segCardY + 0.54;
  if (selectedSegment === 'impulse' && activeSegment.secondaryImageSrc) {
    const stick = await preparePptxImage(activeSegment.imageSrc, {
      mode: 'contain',
      maxDimension: 700,
    });
    const cup = await preparePptxImage(activeSegment.secondaryImageSrc, {
      mode: 'contain',
      maxDimension: 600,
    });
    const rStick = fitContainRect(
      { x: prodAreaX - 0.04, y: prodAreaY + 0.02, w: 0.92, h: 1.48 },
      stick.width,
      stick.height
    );
    const rCup = fitContainRect(
      { x: prodAreaX + 0.48, y: prodAreaY + 0.42, w: 0.78, h: 1.08 },
      cup.width,
      cup.height
    );
    slide.addImage({ data: stick.dataUrl, ...rStick, rotate: 354 });
    slide.addImage({ data: cup.dataUrl, ...rCup, rotate: 6 });
  } else {
    const tub = await preparePptxImage(activeSegment.imageSrc, {
      mode: 'cover',
      targetAspect: 1,
      maxDimension: 600,
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: prodAreaX + 0.08,
      y: prodAreaY + 0.16,
      w: 1.08,
      h: 1.08,
      rotate: 357,
      fill: { color: C.white },
      line: { color: C.white, width: 2.5 },
      shadow: CARD_SHADOW,
    });
    slide.addImage({
      data: tub.dataUrl,
      x: prodAreaX + 0.11,
      y: prodAreaY + 0.19,
      w: 1.02,
      h: 1.02,
      rotate: 357,
    });
  }
  slide.addText(activeSegment.productCaption, {
    x: prodAreaX - 0.06,
    y: segCardY + segCardH - 0.64,
    w: 1.32,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 9,
    bold: true,
    color: C.forest,
    align: 'center',
    margin: 0,
  });

  slide.addShape(pptx.ShapeType.line, {
    x: col2X + 0.28,
    y: segCardY + segCardH - 0.36,
    w: col2W - 0.56,
    h: 0,
    line: { color: C.line, width: 0.8 },
  });
  slide.addText(`Source: ${activeSegment.source}`, {
    x: col2X + 0.28,
    y: segCardY + segCardH - 0.31,
    w: col2W - 0.56,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    margin: 0,
  });

  // =========================================================================
  // COLUMN 3: 2. Consumer Behavioral Shifts (2x2 Grid)
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: col3X,
    y: topY,
    w: col3W,
    h: colH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('2. Consumer Behavioral Shifts', {
    x: col3X + 0.18,
    y: topY + 0.14,
    w: 2.95,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText('2024–2033F Drivers', {
    x: col3X + col3W - 1.65,
    y: topY + 0.16,
    w: 1.48,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  const subGap = 0.14;
  const subW = (col3W - 0.36 - subGap) / 2;
  const subH = (colH - 0.66 - subGap) / 2;
  const subX0 = col3X + 0.18;
  const subY0 = topY + 0.52;

  const addMiniDonut = (
    x: number,
    y: number,
    size: number,
    pieData: { name: string; value: number; color: string }[],
    centerText: string,
    centerFontSize: number,
    bgColor: string
  ) => {
    slide.addChart(
      pptx.ChartType.doughnut,
      [
        {
          name: 'Share',
          labels: pieData.map((d) => d.name),
          values: pieData.map((d) => d.value),
        },
      ],
      {
        x,
        y,
        w: size,
        h: size,
        holeSize: 58,
        firstSliceAng: 0,
        chartColors: pieData.map((d) => stripHash(d.color)),
        dataBorder: { pt: 1, color: bgColor },
        showLegend: false,
        showLabel: false,
        showPercent: false,
        showValue: false,
        showTitle: false,
      }
    );
    slide.addText(centerText, {
      x: x + size * 0.16,
      y: y + size * 0.22,
      w: size * 0.68,
      h: size * 0.56,
      fontFace: FONT_MAIN,
      fontSize: centerFontSize,
      bold: true,
      color: C.ink,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  };

  // 2.1a Sensory Focus (Top-Left)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subX0,
    y: subY0,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  addMiniDonut(
    subX0 + 0.1,
    subY0 + 0.12,
    0.86,
    SLIDE_1_DATA.behavioralShifts.sensoryPie,
    '87%',
    12,
    C.white
  );
  slide.addText(
    [
      {
        text: '2.1 SENSORY FOCUS\n',
        options: { fontFace: FONT_MAIN, fontSize: 8, bold: true, color: C.deep },
      },
      {
        text: 'Flavor & Texture Priority',
        options: { fontFace: FONT_MAIN, fontSize: 10.5, bold: true, color: C.ink },
      },
    ],
    {
      x: subX0 + 1.0,
      y: subY0 + 0.14,
      w: subW - 1.08,
      h: 0.82,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
    }
  );
  slide.addText('87% prioritize sensory richness (creaminess, authentic taste).', {
    x: subX0 + 0.12,
    y: subY0 + 1.06,
    w: subW - 0.24,
    h: 0.8,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });
  slide.addText('Mondelez, 2024', {
    x: subX0 + 0.12,
    y: subY0 + subH - 0.3,
    w: subW - 0.24,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    margin: 0,
  });

  // 2.1b Income (Top-Right)
  const subX1 = subX0 + subW + subGap;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subX1,
    y: subY0,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  addMiniDonut(
    subX1 + 0.1,
    subY0 + 0.12,
    0.86,
    SLIDE_1_DATA.behavioralShifts.purchasingPowerPie,
    '69.6%',
    10.5,
    C.white
  );
  slide.addText(
    [
      {
        text: '2.1 INCOME\n',
        options: { fontFace: FONT_MAIN, fontSize: 8, bold: true, color: C.deep },
      },
      {
        text: 'Premium Buying Power',
        options: { fontFace: FONT_MAIN, fontSize: 10.5, bold: true, color: C.ink },
      },
    ],
    {
      x: subX1 + 1.0,
      y: subY0 + 0.14,
      w: subW - 1.08,
      h: 0.82,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
    }
  );
  slide.addText('38.9% High-Income + 30.7% Mid-Income hold strong WTP.', {
    x: subX1 + 0.12,
    y: subY0 + 1.06,
    w: subW - 0.24,
    h: 0.8,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });
  slide.addText('Statista, 2026', {
    x: subX1 + 0.12,
    y: subY0 + subH - 0.3,
    w: subW - 0.24,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    margin: 0,
  });

  // 2.2 Healthier Indulgence (Bottom-Left)
  const subY1 = subY0 + subH + subGap;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subX0,
    y: subY1,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.cream },
    line: { color: C.deep, width: 0.8 },
  });
  slide.addText(
    [
      {
        text: '2.2 HEALTHIER INDULGENCE\n',
        options: { fontFace: FONT_MAIN, fontSize: 8, bold: true, color: C.deep },
      },
      {
        text: '10.2% CAGR\n',
        options: { fontFace: FONT_CONDENSED, fontSize: 21, color: C.deep },
      },
      {
        text: 'APAC Reduced-Sugar F&B Growth (2026–2033F)',
        options: { fontFace: FONT_MAIN, fontSize: 9, bold: true, color: C.ink },
      },
    ],
    {
      x: subX0 + 0.12,
      y: subY1 + 0.08,
      w: subW - 0.24,
      h: 0.96,
      margin: 0,
      lineSpacingMultiple: 1.06,
    }
  );
  addMiniDonut(
    subX0 + 0.1,
    subY1 + 1.12,
    0.76,
    SLIDE_1_DATA.behavioralShifts.naturalSugarPie,
    '47%',
    11,
    C.cream
  );
  slide.addText('47% open to natural low-sugar options.', {
    x: subX0 + 0.9,
    y: subY1 + 1.12,
    w: subW - 1.0,
    h: 0.76,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.14,
  });
  slide.addText('Grand View Horizon, 2026; Mondelez', {
    x: subX0 + 0.12,
    y: subY1 + subH - 0.3,
    w: subW - 0.24,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8,
    bold: true,
    color: C.muted,
    margin: 0,
  });

  // 2.3 Social-First (Bottom-Right)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subX1,
    y: subY1,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  addMiniDonut(
    subX1 + 0.1,
    subY1 + 0.12,
    0.86,
    SLIDE_1_DATA.behavioralShifts.socialDiscoveryPie,
    '80%',
    12,
    C.white
  );
  slide.addText(
    [
      {
        text: '2.3 SOCIAL-FIRST\n',
        options: { fontFace: FONT_MAIN, fontSize: 8, bold: true, color: C.deep },
      },
      {
        text: 'Social Media Discovery',
        options: { fontFace: FONT_MAIN, fontSize: 10.5, bold: true, color: C.ink },
      },
    ],
    {
      x: subX1 + 1.0,
      y: subY1 + 0.14,
      w: subW - 1.08,
      h: 0.82,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.12,
    }
  );
  slide.addText(
    '80% discover new desserts online; Gen Z demands photogenic appeal.',
    {
      x: subX1 + 0.12,
      y: subY1 + 1.06,
      w: subW - 0.24,
      h: 0.8,
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: C.ink,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.18,
    }
  );
  slide.addText('Mondelez, 2024', {
    x: subX1 + 0.12,
    y: subY1 + subH - 0.3,
    w: subW - 0.24,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    margin: 0,
  });

  await addKeyTakeawayBanner(pptx, slide, SLIDE_1_DATA.keyTakeaway);
}

export async function buildSlide2BrandOverview(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '02',
    'Brand',
    'Overview',
    SLIDE_2_DATA.actionTitle,
    22
  );

  const { heritage, coreOfferingsMedia, bakeryItems, portfolioLines } =
    SLIDE_2_DATA;

  // =========================================================================
  // BAND 1: 1. Heritage & 2020 Brand Refresh
  // =========================================================================
  const b1Y = 0.96;
  const b1H = 2.92;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y: b1Y,
    w: CONTENT_W,
    h: b1H,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('1. Heritage & 2020 Brand Refresh', {
    x: MARGIN_X + 0.18,
    y: b1Y + 0.1,
    w: 5.5,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(`${heritage.refreshSource} · ${heritage.rootsSource}`, {
    x: MARGIN_X + CONTENT_W - 3.6,
    y: b1Y + 0.12,
    w: 3.42,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  const stageGap = 0.18;
  const stagesW = CONTENT_W - 0.36;
  const s1W = (stagesW - stageGap * 2) * 0.26;
  const s2W = (stagesW - stageGap * 2) * 0.28;
  const s3W = stagesW - stageGap * 2 - s1W - s2W;
  const stageY = b1Y + 0.44;
  const stageH = b1H - 0.58;

  const s1X = MARGIN_X + 0.18;
  const s2X = s1X + s1W + stageGap;
  const s3X = s2X + s2W + stageGap;

  // Stage 1: 1.1 Brand Roots (1958)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: s1X,
    y: stageY,
    w: s1W,
    h: stageH,
    rectRadius: 0.1,
    fill: { color: C.kraft },
    line: { color: C.line, width: 0.8 },
  });
  slide.addText(
    [
      {
        text: '1.1 BRAND ROOTS\n',
        options: { fontFace: FONT_MAIN, fontSize: 8.5, bold: true, color: C.deep },
      },
      {
        text: `${heritage.rootsYear}  `,
        options: { fontFace: FONT_CONDENSED, fontSize: 24, color: C.ink },
      },
      {
        text: heritage.rootsLocation,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.deep },
      },
    ],
    {
      x: s1X + 0.14,
      y: stageY + 0.1,
      w: s1W - 0.78,
      h: 0.72,
      margin: 0,
      lineSpacingMultiple: 1.06,
    }
  );

  const stamp = await preparePptxImage('/assets/aistudio/stamp-35trangtien_4c4e3daf.png', {
    mode: 'contain',
    maxDimension: 400,
    opacity: 0.9,
  });
  slide.addImage({
    data: stamp.dataUrl,
    x: s1X + s1W - 0.68,
    y: stageY + 0.1,
    w: 0.54,
    h: 0.54,
    rotate: 354,
  });

  slide.addText(heritage.rootsCopy, {
    x: s1X + 0.14,
    y: stageY + 0.86,
    w: s1W - 0.28,
    h: 1.02,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.24,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: s1X + 0.14,
    y: stageY + stageH - 0.34,
    w: s1W - 0.28,
    h: 0,
    line: { color: C.agedKraft, width: 0.8 },
  });
  slide.addText('Heritage Flagship · Hanoi', {
    x: s1X + 0.14,
    y: stageY + stageH - 0.3,
    w: 1.7,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    margin: 0,
  });
  slide.addText(heritage.rootsSource, {
    x: s1X + s1W - 1.32,
    y: stageY + stageH - 0.3,
    w: 1.18,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  // Stage 2: 1.2 Identity Transformation (2020)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: s2X,
    y: stageY,
    w: s2W,
    h: stageH,
    rectRadius: 0.1,
    fill: { color: C.cream },
    line: { color: C.deep, width: 0.9 },
  });
  slide.addText(
    [
      {
        text: '1.2 IDENTITY TRANSFORMATION\n',
        options: { fontFace: FONT_MAIN, fontSize: 8.5, bold: true, color: C.deep },
      },
      {
        text: `${heritage.refreshYear}  `,
        options: { fontFace: FONT_CONDENSED, fontSize: 24, color: C.deep },
      },
      {
        text: heritage.refreshSource,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.muted },
      },
    ],
    {
      x: s2X + 0.14,
      y: stageY + 0.1,
      w: s2W - 0.78,
      h: 0.72,
      margin: 0,
      lineSpacingMultiple: 1.06,
    }
  );

  const greenLogo = await preparePptxImage('/assets/aistudio/logo-green_2cd60355.png', {
    mode: 'contain',
    maxDimension: 400,
  });
  const greenRect = fitContainRect(
    { x: s2X + s2W - 0.66, y: stageY + 0.1, w: 0.52, h: 0.52 },
    greenLogo.width,
    greenLogo.height
  );
  slide.addImage({ data: greenLogo.dataUrl, ...greenRect });

  // Slogan Highlight Box
  slide.addShape(pptx.ShapeType.roundRect, {
    x: s2X + 0.14,
    y: stageY + 0.84,
    w: s2W - 0.28,
    h: 0.66,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  slide.addText(
    [
      {
        text: `“${heritage.slogan}”\n`,
        options: {
          fontFace: FONT_SCRIPT,
          fontSize: 15,
          bold: true,
          color: C.deep,
        },
      },
      {
        text: `(${heritage.sloganTranslation}) · Nostalgia meets modern appeal`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8.2,
          bold: true,
          color: C.muted,
        },
      },
    ],
    {
      x: s2X + 0.22,
      y: stageY + 0.88,
      w: s2W - 0.44,
      h: 0.58,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.05,
    }
  );
  slide.addText(heritage.refreshSummary, {
    x: s2X + 0.14,
    y: stageY + 1.56,
    w: s2W - 0.28,
    h: stageH - 1.64,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.2,
  });

  // Connector badges between Stage 1->2 and Stage 2->3
  [s1X + s1W, s2X + s2W].forEach((edgeX) => {
    const cx = edgeX + stageGap / 2;
    const cy = stageY + stageH / 2;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: cx - 0.12,
      y: cy - 0.12,
      w: 0.24,
      h: 0.24,
      fill: { color: C.deep },
      line: { type: 'none' },
    });
    slide.addText('→', {
      x: cx - 0.12,
      y: cy - 0.13,
      w: 0.24,
      h: 0.24,
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: C.cream,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  });

  // Stage 3: Pure Image-Only 2020 Visual Identity
  slide.addShape(pptx.ShapeType.roundRect, {
    x: s3X,
    y: stageY,
    w: s3W,
    h: stageH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  const pkgW = s3W - 0.14;
  const pkgH = stageH - 0.14;
  const pkgImg = await preparePptxImage(heritage.packagingImageSrc, {
    mode: 'cover',
    targetAspect: pkgW / pkgH,
    borderRadiusPx: 14,
    maxDimension: 1400,
  });
  slide.addImage({
    data: pkgImg.dataUrl,
    x: s3X + 0.07,
    y: stageY + 0.07,
    w: pkgW,
    h: pkgH,
  });

  // =========================================================================
  // BAND 2: 2. Brand Architecture (Branded House)
  // =========================================================================
  const b2Y = 4.02;
  const b2H = 3.28;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y: b2Y,
    w: CONTENT_W,
    h: b2H,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('2. Brand Architecture (Branded House)', {
    x: MARGIN_X + 0.18,
    y: b2Y + 0.1,
    w: 6.0,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(
    'Core Revenue Engine vs. Secondary & Discontinued Extensions',
    {
      x: MARGIN_X + CONTENT_W - 5.2,
      y: b2Y + 0.12,
      w: 5.02,
      h: 0.26,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: C.muted,
      align: 'right',
      margin: 0,
    }
  );

  const pilGap = 0.18;
  const pilTotalW = CONTENT_W - 0.36;
  const p1W = (pilTotalW - pilGap * 2) * 0.48;
  const p2W = (pilTotalW - pilGap * 2) * 0.32;
  const p3W = pilTotalW - pilGap * 2 - p1W - p2W;
  const pilY = b2Y + 0.44;
  const pilH = b2H - 0.58;

  const p1X = MARGIN_X + 0.18;
  const p2X = p1X + p1W + pilGap;
  const p3X = p2X + p2W + pilGap;

  // Pillar 1: Kem Tràng Tiền (Core) — 5 Floating Product Cutouts + Captions
  const coreLine = portfolioLines[0];
  slide.addShape(pptx.ShapeType.roundRect, {
    x: p1X,
    y: pilY,
    w: p1W,
    h: pilH,
    rectRadius: 0.1,
    fill: { color: C.cream },
    line: { color: C.deep, width: 1 },
  });
  slide.addText(coreLine.name, {
    x: p1X + 0.14,
    y: pilY + 0.1,
    w: p1W - 1.8,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 12.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(`✓ ${coreLine.statusLabel}`, {
    x: p1X + p1W - 1.72,
    y: pilY + 0.1,
    w: 1.58,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.deep,
    align: 'right',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: p1X + 0.14,
    y: pilY + 0.42,
    w: p1W - 0.28,
    h: 0,
    line: { color: C.line, width: 0.8 },
  });

  const itemSlotW = (p1W - 0.24) / 5;
  for (let i = 0; i < coreOfferingsMedia.length; i++) {
    const item = coreOfferingsMedia[i];
    const ix = p1X + 0.12 + i * itemSlotW;
    const imgBox = {
      x: ix + 0.04,
      y: pilY + 0.5,
      w: itemSlotW - 0.08,
      h: pilH - 1.02,
    };

    if ('secondarySrc' in item && item.secondarySrc) {
      const vani = await preparePptxImage(item.secondarySrc, {
        mode: 'contain',
        maxDimension: 600,
      });
      const com = await preparePptxImage(item.src, {
        mode: 'contain',
        maxDimension: 600,
      });
      const rVani = fitContainRect(
        {
          x: imgBox.x + imgBox.w * 0.22,
          y: imgBox.y,
          w: imgBox.w * 0.82,
          h: imgBox.h * 0.72,
        },
        vani.width,
        vani.height
      );
      const rCom = fitContainRect(
        {
          x: imgBox.x - imgBox.w * 0.04,
          y: imgBox.y + imgBox.h * 0.26,
          w: imgBox.w * 0.86,
          h: imgBox.h * 0.74,
        },
        com.width,
        com.height
      );
      slide.addImage({ data: vani.dataUrl, ...rVani });
      slide.addImage({ data: com.dataUrl, ...rCom });
    } else {
      const prod = await preparePptxImage(item.src, {
        mode: 'contain',
        knockoutWhite: !item.isCutout,
        maxDimension: 700,
      });
      const rProd = fitContainRect(imgBox, prod.width, prod.height);
      slide.addImage({ data: prod.dataUrl, ...rProd });
    }

    slide.addText(
      [
        {
          text: `${item.label}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 9.2, bold: true, color: C.ink },
        },
        {
          text: item.subLabel,
          options: { fontFace: FONT_MAIN, fontSize: 8.2, bold: true, color: C.muted },
        },
      ],
      {
        x: ix,
        y: pilY + pilH - 0.46,
        w: itemSlotW,
        h: 0.4,
        align: 'center',
        valign: 'top',
        margin: 0,
        lineSpacingMultiple: 1.05,
      }
    );
  }

  // Pillar 2: Bánh & Bánh mì Tràng Tiền — 2 Photos + Captions
  const bakeryLine = portfolioLines[1];
  slide.addShape(pptx.ShapeType.roundRect, {
    x: p2X,
    y: pilY,
    w: p2W,
    h: pilH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.9 },
  });
  slide.addText(bakeryLine.name, {
    x: p2X + 0.14,
    y: pilY + 0.1,
    w: p2W - 1.55,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 11.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(bakeryLine.statusLabel, {
    x: p2X + p2W - 1.48,
    y: pilY + 0.1,
    w: 1.34,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 9,
    bold: true,
    color: C.oliveMuted,
    align: 'right',
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: p2X + 0.14,
    y: pilY + 0.42,
    w: p2W - 0.28,
    h: 0,
    line: { color: C.line, width: 0.8 },
  });

  const bGap = 0.14;
  const bSlotW = (p2W - 0.28 - bGap) / 2;
  const bPhotoH = pilH - 0.94;
  for (let i = 0; i < bakeryItems.length; i++) {
    const bItem = bakeryItems[i];
    const bx = p2X + 0.14 + i * (bSlotW + bGap);
    const bImg = await preparePptxImage(bItem.src, {
      mode: 'cover',
      targetAspect: bSlotW / bPhotoH,
      focusY: bItem.id === 'banh-mi' ? 0.55 : 0.5,
      borderRadiusPx: 14,
      maxDimension: 800,
    });
    slide.addImage({
      data: bImg.dataUrl,
      x: bx,
      y: pilY + 0.52,
      w: bSlotW,
      h: bPhotoH,
    });
    slide.addText(bItem.caption, {
      x: bx - 0.04,
      y: pilY + pilH - 0.36,
      w: bSlotW + 0.08,
      h: 0.28,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: C.ink,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  // Pillar 3: Chè & Tràng Tiền Coffee (Discontinued)
  const bevLine = portfolioLines[2];
  slide.addShape(pptx.ShapeType.roundRect, {
    x: p3X,
    y: pilY,
    w: p3W,
    h: pilH,
    rectRadius: 0.1,
    fill: { color: C.discontinuedBg },
    line: { color: C.line, width: 0.9 },
  });
  slide.addText(
    [
      {
        text: `⊘  ${bevLine.statusLabel.toUpperCase()}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 9, bold: true, color: C.muted },
      },
      {
        text: `${bevLine.name}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 12, bold: true, color: C.ink },
      },
      {
        text: bevLine.offerings,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.forest },
      },
    ],
    {
      x: p3X + 0.14,
      y: pilY + 0.12,
      w: p3W - 0.28,
      h: 1.05,
      margin: 0,
      lineSpacingMultiple: 1.18,
    }
  );
  slide.addShape(pptx.ShapeType.roundRect, {
    x: p3X + 0.14,
    y: pilY + 1.24,
    w: p3W - 0.28,
    h: 0.68,
    rectRadius: 0.08,
    fill: { color: C.paper },
    line: { color: C.line, width: 0.8 },
  });
  slide.addText(
    [
      {
        text: 'CURRENT AVAILABILITY\n',
        options: { fontFace: FONT_MAIN, fontSize: 8, bold: true, color: C.muted },
      },
      {
        text: bevLine.detailNote,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.ink },
      },
    ],
    {
      x: p3X + 0.24,
      y: pilY + 1.3,
      w: p3W - 0.48,
      h: 0.56,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.15,
    }
  );
  slide.addText(
    'Illustrates challenge of stretching core ice cream equity into standalone F&B lines.',
    {
      x: p3X + 0.14,
      y: pilY + pilH - 0.62,
      w: p3W - 0.28,
      h: 0.52,
      fontFace: FONT_MAIN,
      fontSize: 8.5,
      bold: true,
      color: C.muted,
      valign: 'bottom',
      margin: 0,
      lineSpacingMultiple: 1.15,
    }
  );
}

export async function buildSlide3BrandIssues(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '02',
    'Brand',
    'Issues',
    SLIDE_3_DATA.actionTitle,
    21
  );

  const topY = 0.98;
  const colH = 5.36;
  const gap = 0.22;
  const leftW = (CONTENT_W - gap) * 0.44;
  const rightW = CONTENT_W - gap - leftW;
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + gap;

  const NEG_RED = 'DC2626';

  // =========================================================================
  // LEFT COLUMN: 1. Declining Market Share (0%-5% Waterfall) + Compact 3. Brand Dilution
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: topY,
    w: leftW,
    h: colH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText('1. Declining Market Share', {
    x: leftX + 0.2,
    y: topY + 0.14,
    w: 3.3,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(SLIDE_3_DATA.marketShareSource, {
    x: leftX + leftW - 1.85,
    y: topY + 0.16,
    w: 1.65,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  // Native Editable Column Chart (Y-axis: 3% to 5%, first bar green, 2021–2025 red)
  const wfData = SLIDE_3_DATA.marketShare;
  slide.addChart(
    pptx.ChartType.bar,
    [
      {
        name: 'Market Share (%)',
        labels: wfData.map((d) => d.year),
        values: wfData.map((d) => d.value),
      },
    ],
    {
      x: leftX + 0.16,
      y: topY + 0.56,
      w: leftW - 0.32,
      h: 2.92,
      barDir: 'col',
      barGrouping: 'clustered',
      barGapWidthPct: 68,
      chartColors: [C.green, NEG_RED, NEG_RED, NEG_RED, NEG_RED],
      showLegend: false,
      showTitle: false,
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelFormatCode: '0.0"%"',
      dataLabelFontFace: FONT_MAIN,
      dataLabelFontSize: 11.5,
      dataLabelFontBold: true,
      dataLabelColor: C.ink,
      valAxisMinVal: 3,
      valAxisMaxVal: 5,
      valAxisMajorUnit: 0.5,
      valAxisLabelFormatCode: '0.0"%"',
      valAxisLabelFontFace: FONT_MAIN,
      valAxisLabelFontSize: 8.5,
      valAxisLabelColor: C.muted,
      valAxisLineShow: false,
      valGridLine: { color: 'E2DBD0', style: 'dash', size: 0.75 },
      catGridLine: { style: 'none' },
      catAxisLineColor: C.agedKraft,
      catAxisLineSize: 1.4,
      catAxisLabelFontFace: FONT_MAIN,
      catAxisLabelFontSize: 10.5,
      catAxisLabelFontBold: true,
      catAxisLabelColor: C.ink,
      plotArea: { fill: { color: C.paper } },
    }
  );

  // Compact 3. Brand Dilution Card (Bottom Left)
  const dilH = 1.62;
  const dilY = topY + colH - dilH - 0.16;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX + 0.18,
    y: dilY,
    w: leftW - 0.36,
    h: dilH,
    rectRadius: 0.12,
    fill: { color: C.cream },
    line: { color: C.line, width: 0.9 },
  });
  slide.addText(SLIDE_3_DATA.brandDilution.title, {
    x: leftX + 0.32,
    y: dilY + 0.1,
    w: leftW - 0.64,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 12,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(SLIDE_3_DATA.brandDilution.copy, {
    x: leftX + 0.32,
    y: dilY + 0.4,
    w: leftW - 0.64,
    h: dilH - 0.78,
    fontFace: FONT_MAIN,
    fontSize: 10.2,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: leftX + 0.32,
    y: dilY + dilH - 0.32,
    w: leftW - 0.64,
    h: 0,
    line: { color: C.line, width: 0.8 },
  });
  slide.addText('Core Ice Cream Equity · Diluted', {
    x: leftX + 0.32,
    y: dilY + dilH - 0.28,
    w: 2.6,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.8,
    bold: true,
    color: C.forest,
    margin: 0,
  });
  slide.addText('Chè & Coffee · Discontinued', {
    x: leftX + leftW - 2.6,
    y: dilY + dilH - 0.28,
    w: 2.28,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.8,
    bold: true,
    color: NEG_RED,
    align: 'right',
    margin: 0,
  });

  // =========================================================================
  // RIGHT COLUMN: 2. Retail Disruption & Channel Constraints
  // Left sub-col (Flagship + Narrow Limited Channel Reach) | Right sub-col (Note + Reviews)
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rightX,
    y: topY,
    w: rightW,
    h: colH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  const rd = SLIDE_3_DATA.retailDisruption;
  slide.addText('2. Retail Disruption & Channel Constraints', {
    x: rightX + 0.2,
    y: topY + 0.14,
    w: 4.6,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(rd.source, {
    x: rightX + rightW - 2.15,
    y: topY + 0.16,
    w: 1.95,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  const bodyY = topY + 0.52;
  const bodyH = colH - 0.68;
  const subGap = 0.18;
  const innerRightW = rightW - 0.38;
  const subLeftW = (innerRightW - subGap) * 0.41;
  const subRightW = innerRightW - subGap - subLeftW;
  const subLeftX = rightX + 0.19;
  const subRightX = subLeftX + subLeftW + subGap;

  // Left Sub-Column Top: Flagship Closure Photo + Caption
  const flagBlockH = bodyH * 0.45;
  const flagPhotoH = flagBlockH - 0.26;
  const flagImg = await preparePptxImage(rd.flagshipImageSrc, {
    mode: 'cover',
    targetAspect: subLeftW / flagPhotoH,
    borderRadiusPx: 14,
    maxDimension: 1000,
  });
  slide.addImage({
    data: flagImg.dataUrl,
    x: subLeftX,
    y: bodyY,
    w: subLeftW,
    h: flagPhotoH,
  });
  slide.addText(rd.flagshipCaption, {
    x: subLeftX - 0.04,
    y: bodyY + flagPhotoH + 0.03,
    w: subLeftW + 0.08,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 8.4,
    bold: true,
    color: NEG_RED,
    align: 'center',
    margin: 0,
  });

  // Left Sub-Column Bottom: Narrowed Limited Channel Reach + Larger 2x2 Greyscale Stickers
  const chY = bodyY + flagBlockH + 0.12;
  const chH = bodyH - flagBlockH - 0.12;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subLeftX,
    y: chY,
    w: subLeftW,
    h: chH,
    rectRadius: 0.12,
    fill: { color: C.kraft },
    line: { color: C.line, width: 0.9 },
  });
  slide.addText(rd.channelTitle, {
    x: subLeftX + 0.14,
    y: chY + 0.08,
    w: subLeftW - 0.28,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 10.8,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText('Absent in MT / CVS', {
    x: subLeftX + 0.14,
    y: chY + 0.3,
    w: subLeftW - 0.28,
    h: 0.2,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    bold: true,
    color: NEG_RED,
    margin: 0,
  });
  slide.addText(rd.channelCopy, {
    x: subLeftX + 0.14,
    y: chY + 0.5,
    w: subLeftW - 0.28,
    h: 0.62,
    fontFace: FONT_MAIN,
    fontSize: 8.6,
    bold: true,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.15,
  });

  // Larger 2x2 Greyscale Chain Stickers
  const gridX = subLeftX + 0.14;
  const gridY = chY + chH - 1.24;
  const gridW = subLeftW - 0.28;
  const cGapX = 0.16;
  const cGapY = 0.08;
  const stickerW = (gridW - cGapX) / 2;
  const stickerH = 0.54;

  for (let i = 0; i < rd.missingChains.length; i++) {
    const chain = rd.missingChains[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const sx = gridX + col * (stickerW + cGapX);
    const sy = gridY + row * (stickerH + cGapY);
    const greyAsset = await preparePptxImage(chain.src, {
      mode: 'contain',
      grayscale: true,
      knockoutWhite: chain.name !== 'GO!',
      borderRadiusPx: chain.name === 'GO!' ? 14 : undefined,
      opacity: 0.85,
      maxDimension: 600,
    });
    const cRect = fitContainRect(
      { x: sx, y: sy, w: stickerW, h: stickerH },
      greyAsset.width,
      greyAsset.height
    );
    slide.addImage({ data: greyAsset.dataUrl, ...cRect });
  }

  // Right Sub-Column: New Location Note Banner + 2 Google Maps Reviews
  const noteH = 0.32;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: subRightX,
    y: bodyY,
    w: subRightW,
    h: noteH,
    rectRadius: 0.08,
    fill: { color: C.cream },
    line: { color: C.deep, width: 0.8, transparency: 55 },
  });
  slide.addText(rd.googleReviewsNote, {
    x: subRightX + 0.08,
    y: bodyY,
    w: subRightW - 0.16,
    h: noteH,
    fontFace: FONT_MAIN,
    fontSize: 9.2,
    bold: true,
    color: C.ink,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  const revStartY = bodyY + noteH + 0.1;
  const revAvailH = bodyH - noteH - 0.1;
  const revGap = 0.12;
  const revItemH = (revAvailH - revGap) / 2;
  for (let i = 0; i < rd.googleReviews.length; i++) {
    const rev = rd.googleReviews[i];
    const ry = revStartY + i * (revItemH + revGap);
    const cardH = revItemH - 0.24;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: subRightX,
      y: ry,
      w: subRightW,
      h: cardH,
      rectRadius: 0.1,
      fill: { color: C.white },
      line: { color: C.line, width: 0.8 },
    });

    const revAsset = await preparePptxImage(rev.src, {
      mode: 'contain',
      maxDimension: 1200,
    });
    const revRect = fitContainRect(
      { x: subRightX + 0.08, y: ry + 0.06, w: subRightW - 0.16, h: cardH - 0.12 },
      revAsset.width,
      revAsset.height
    );
    slide.addImage({ data: revAsset.dataUrl, ...revRect });

    slide.addText(rev.caption, {
      x: subRightX,
      y: ry + cardH + 0.02,
      w: subRightW,
      h: 0.22,
      fontFace: FONT_MAIN,
      fontSize: 9,
      bold: true,
      color: C.ink,
      align: 'center',
      margin: 0,
    });
  }

  await addKeyTakeawayBanner(pptx, slide, SLIDE_3_DATA.keyTakeaway);
}
