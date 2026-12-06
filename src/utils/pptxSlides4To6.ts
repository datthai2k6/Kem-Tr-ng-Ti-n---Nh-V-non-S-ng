import type PptxGenJS from 'pptxgenjs';
import {
  SLIDE_4_COMPETITIVE_DATA,
  SLIDE_5_POSITIONING_DATA,
  SLIDE_6_SWOT_DATA,
} from '../data/deckData';
import { fitContainRect, preparePptxImage } from './pptxAssets';
import {
  addKeyTakeawayBanner,
  C,
  CARD_SHADOW,
  CONTENT_W,
  FONT_CONDENSED,
  FONT_MAIN,
  initSlideChrome,
  MARGIN_X,
} from './pptxShared';

function stripHash(hex: string): string {
  return hex.replace('#', '').toUpperCase();
}

export interface CompetitiveExportOptions {
  activeRowIndex: number;
  isFocusMode: boolean;
}

export async function buildSlide4CompetitiveLandscape(
  pptx: PptxGenJS,
  options: CompetitiveExportOptions = { activeRowIndex: 0, isFocusMode: false }
): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '03',
    'Brand',
    'Audit',
    SLIDE_4_COMPETITIVE_DATA.actionTitle,
    21
  );

  const { brands, rows } = SLIDE_4_COMPETITIVE_DATA;
  const safeRowIndex = Math.max(
    0,
    Math.min(options.activeRowIndex, rows.length - 1)
  );
  const isFocusMode = options.isFocusMode;

  // Outer card frame matching Slide 4 full-stage matrix
  const cardX = MARGIN_X;
  const cardY = 0.98;
  const cardW = CONTENT_W;
  const cardH = 6.32;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: cardX,
    y: cardY,
    w: cardW,
    h: cardH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1.2 },
    shadow: CARD_SHADOW,
  });

  const tableX = cardX + 0.06;
  const tableY = cardY + 0.06;
  const tableW = cardW - 0.12;
  const tableH = cardH - 0.12;

  const colW = [
    tableW * 0.142,
    ...brands.map((b) => tableW * (b.isOurBrand ? 0.138 : 0.12)),
  ];

  const headerRowH = 1.1;
  const bodyTotalH = tableH - headerRowH;
  const rowH: number[] = [headerRowH];
  if (isFocusMode) {
    const activeH = 2.48;
    const collapsedH = (bodyTotalH - activeH) / Math.max(1, rows.length - 1);
    rows.forEach((_, idx) => {
      rowH.push(idx === safeRowIndex ? activeH : collapsedH);
    });
  } else {
    const evenH = bodyTotalH / rows.length;
    rows.forEach(() => rowH.push(evenH));
  }

  const thinBorder: PptxGenJS.BorderProps = {
    type: 'solid',
    pt: 0.75,
    color: C.line,
  };
  const headerBottomBorder: PptxGenJS.BorderProps = {
    type: 'solid',
    pt: 1.5,
    color: C.line,
  };
  const noBorder: PptxGenJS.BorderProps = { type: 'none' };

  const tableRows: PptxGenJS.TableRow[] = [];

  // Header Row (Row 0): Criteria + blank header cells overlaid with crisp logo plates
  const headerRow: PptxGenJS.TableRow = [
    {
      text: 'CRITERIA',
      options: {
        fill: { color: C.warmWhite },
        color: C.deep,
        fontFace: FONT_MAIN,
        fontSize: 11.5,
        bold: true,
        align: 'left',
        valign: 'middle',
        margin: [0.06, 0.1, 0.06, 0.12],
        border: [noBorder, thinBorder, headerBottomBorder, noBorder],
      },
    },
    ...brands.map((brand, bIdx) => ({
      text: '',
      options: {
        fill: { color: brand.isOurBrand ? C.deep : C.warmWhite },
        border: [
          noBorder,
          bIdx === brands.length - 1 ? noBorder : thinBorder,
          headerBottomBorder,
          thinBorder,
        ] as [
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
          PptxGenJS.BorderProps,
        ],
      },
    })),
  ];
  tableRows.push(headerRow);

  // Body Rows (Rows 1..6)
  rows.forEach((row, rIdx) => {
    const isActive = rIdx === safeRowIndex;
    const isExpanded = !isFocusMode || isActive;
    const isLast = rIdx === rows.length - 1;
    const bottomB = isLast ? noBorder : thinBorder;

    const critFill = isFocusMode && isActive ? C.cream : C.paper;
    const numColor = !isFocusMode || isActive ? C.deep : '8C8476';
    const titleColor = !isFocusMode || isActive ? C.ink : C.muted;

    const cells: PptxGenJS.TableRow = [
      {
        text: [
          {
            text: `${row.stepNumber}  `,
            options: {
              fontFace: FONT_MAIN,
              fontSize: 10,
              bold: true,
              color: numColor,
            },
          },
          {
            text: row.criteria,
            options: {
              fontFace: FONT_MAIN,
              fontSize: !isFocusMode || isActive ? 11.5 : 10,
              bold: true,
              color: titleColor,
            },
          },
        ],
        options: {
          fill: { color: critFill },
          align: 'left',
          valign: 'middle',
          margin: [0.05, 0.08, 0.05, 0.12],
          border: [thinBorder, thinBorder, bottomB, noBorder],
        },
      },
      ...brands.map((brand, bIdx) => {
        const isOurBrand = Boolean(brand.isOurBrand);
        const isGapHighlight = isOurBrand && Boolean(row.ourGapFlag);

        let cellBg: string;
        if (isOurBrand) {
          cellBg = !isFocusMode || isActive ? 'FCF8D0' : 'FAF6E4';
        } else if (isFocusMode) {
          cellBg = isActive ? C.white : 'EFE9DD';
        } else {
          cellBg = rIdx % 2 === 0 ? C.white : C.warmWhite;
        }

        return {
          text: isExpanded ? row.values[brand.key] : '—',
          options: {
            fill: { color: cellBg },
            fontFace: FONT_MAIN,
            fontSize: isExpanded ? (isFocusMode ? 12 : 10.5) : 11,
            bold: true,
            color: !isExpanded
              ? 'CFC7B7'
              : isGapHighlight
                ? C.terracotta
                : C.ink,
            align: isExpanded ? ('left' as const) : ('center' as const),
            valign: 'middle' as const,
            margin: (isExpanded
              ? [0.05, 0.09, 0.05, 0.09]
              : [0.02, 0.04, 0.02, 0.04]) as [number, number, number, number],
            border: [
              thinBorder,
              bIdx === brands.length - 1 ? noBorder : thinBorder,
              bottomB,
              thinBorder,
            ] as [
              PptxGenJS.BorderProps,
              PptxGenJS.BorderProps,
              PptxGenJS.BorderProps,
              PptxGenJS.BorderProps,
            ],
          },
        };
      }),
    ];

    tableRows.push(cells);
  });

  slide.addTable(tableRows, {
    x: tableX,
    y: tableY,
    w: tableW,
    h: tableH,
    colW,
    rowH,
    autoPage: false,
  });

  // Overlay crisp rounded logo plates + aspect-preserved brand logos onto Row 0 header cells
  let colCursorX = tableX + colW[0];
  for (let i = 0; i < brands.length; i++) {
    const brand = brands[i];
    const cellW = colW[i + 1];
    const platePadX = 0.08;
    const platePadY = 0.09;
    const plateX = colCursorX + platePadX;
    const plateY = tableY + platePadY;
    const plateW = cellW - platePadX * 2;
    const plateH = headerRowH - platePadY * 2;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: plateX,
      y: plateY,
      w: plateW,
      h: plateH,
      rectRadius: 0.08,
      fill: { color: stripHash(brand.headerBg) },
      line: brand.isOurBrand
        ? { type: 'none' }
        : { color: C.kraft, width: 0.75 },
    });

    const logo = await preparePptxImage(brand.logoSrc, {
      mode: 'contain',
      knockoutWhite: brand.key === 'walls',
      maxDimension: 600,
    });
    const logoBox = fitContainRect(
      {
        x: plateX + 0.06,
        y: plateY + 0.06,
        w: plateW - 0.12,
        h: plateH - 0.12,
      },
      logo.width,
      logo.height
    );
    slide.addImage({ data: logo.dataUrl, ...logoBox });

    colCursorX += cellW;
  }
}

export async function buildSlide5PositioningMap(
  pptx: PptxGenJS
): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '03',
    'Brand',
    'Audit',
    SLIDE_5_POSITIONING_DATA.actionTitle,
    21
  );

  const { axes, whitespace, footnote, brands, keyTakeaway } =
    SLIDE_5_POSITIONING_DATA;

  // Outer Map Container Card
  const cardX = MARGIN_X;
  const cardY = 0.98;
  const cardW = CONTENT_W;
  const cardH = 5.36;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: cardX,
    y: cardY,
    w: cardW,
    h: cardH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  // Top Axis Label: PREMIUM PRICE
  slide.addText(
    [
      {
        text: `${axes.topTitle}  `,
        options: { fontFace: FONT_MAIN, fontSize: 11, bold: true, color: C.deep },
      },
      {
        text: axes.topSub,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.muted },
      },
    ],
    {
      x: cardX + 1.5,
      y: cardY + 0.08,
      w: cardW - 3.0,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      margin: 0,
    }
  );

  // Bottom Axis Label: MASS / VALUE PRICE
  slide.addText(
    [
      {
        text: `${axes.bottomTitle}  `,
        options: { fontFace: FONT_MAIN, fontSize: 11, bold: true, color: C.muted },
      },
      {
        text: axes.bottomSub,
        options: { fontFace: FONT_MAIN, fontSize: 9.5, bold: true, color: C.muted },
      },
    ],
    {
      x: cardX + 1.5,
      y: cardY + cardH - 0.36,
      w: cardW - 3.0,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      margin: 0,
    }
  );

  // Left & Right Horizontal Axis Pole Labels
  const sideLabelW = 1.62;
  slide.addText(axes.leftLabel, {
    x: cardX + 0.16,
    y: cardY + cardH / 2 - 0.55,
    w: sideLabelW,
    h: 1.1,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: C.deep,
    align: 'right',
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });

  slide.addText(axes.rightLabel, {
    x: cardX + cardW - sideLabelW - 0.16,
    y: cardY + cardH / 2 - 0.55,
    w: sideLabelW,
    h: 1.1,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: C.muted,
    align: 'left',
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.18,
  });

  // 2×2 Coordinate Canvas
  const mapX = cardX + sideLabelW + 0.32;
  const mapW = cardW - (sideLabelW + 0.32) * 2;
  const mapY = cardY + 0.42;
  const mapH = cardH - 0.84;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: mapX,
    y: mapY,
    w: mapW,
    h: mapH,
    rectRadius: 0.1,
    fill: { color: C.warmWhite },
    line: { color: C.line, width: 1 },
  });

  // Subtle Quadrant Background Tints
  slide.addShape(pptx.ShapeType.rect, {
    x: mapX + 0.02,
    y: mapY + 0.02,
    w: mapW / 2 - 0.02,
    h: mapH / 2 - 0.02,
    fill: { color: C.cream, transparency: 65 },
    line: { type: 'none' },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: mapX + mapW / 2,
    y: mapY + 0.02,
    w: mapW / 2 - 0.02,
    h: mapH - 0.04,
    fill: { color: 'F3EFE6', transparency: 55 },
    line: { type: 'none' },
  });

  // 4-Ray Crosshair Axes with Arrowheads
  const cx = mapX + mapW / 2;
  const cy = mapY + mapH / 2;
  const axisPad = 0.08;

  // Upward ray
  slide.addShape(pptx.ShapeType.line, {
    x: cx,
    y: mapY + axisPad,
    w: 0,
    h: mapH / 2 - axisPad,
    flipV: true,
    line: { color: C.muted, width: 1.5, endArrowType: 'triangle' },
  });
  // Downward ray
  slide.addShape(pptx.ShapeType.line, {
    x: cx,
    y: cy,
    w: 0,
    h: mapH / 2 - axisPad,
    line: { color: C.muted, width: 1.5, endArrowType: 'triangle' },
  });
  // Leftward ray
  slide.addShape(pptx.ShapeType.line, {
    x: mapX + axisPad,
    y: cy,
    w: mapW / 2 - axisPad,
    h: 0,
    flipH: true,
    line: { color: C.muted, width: 1.5, endArrowType: 'triangle' },
  });
  // Rightward ray
  slide.addShape(pptx.ShapeType.line, {
    x: cx,
    y: cy,
    w: mapW / 2 - axisPad,
    h: 0,
    line: { color: C.muted, width: 1.5, endArrowType: 'triangle' },
  });

  // Upward Strategic Migration Arrow (25%, y=63% -> y=45.5%)
  const migX = mapX + mapW * 0.25;
  const migTopY = mapY + mapH * 0.455;
  const migBotY = mapY + mapH * 0.635;
  slide.addShape(pptx.ShapeType.line, {
    x: migX,
    y: migTopY,
    w: 0,
    h: migBotY - migTopY,
    flipV: true,
    line: {
      color: C.deep,
      width: 2.5,
      dashType: 'dash',
      endArrowType: 'triangle',
    },
  });

  // Top-Left Quadrant: Strategic White Space Box (left: 4%, top: 6%, w: 42%, h: 38%)
  const wsX = mapX + mapW * 0.04;
  const wsY = mapY + mapH * 0.06;
  const wsW = mapW * 0.42;
  const wsH = mapH * 0.38;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: wsX,
    y: wsY,
    w: wsW,
    h: wsH,
    rectRadius: 0.1,
    fill: { color: C.cream },
    line: { color: C.deep, width: 1.8, dashType: 'dash' },
    shadow: CARD_SHADOW,
  });

  slide.addText(
    [
      {
        text: `${whitespace.kicker}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 9,
          bold: true,
          color: C.deep,
          charSpacing: 1.2,
        },
      },
      {
        text: `${whitespace.title}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 15,
          bold: true,
          color: C.ink,
        },
      },
      {
        text: whitespace.target,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 9.5,
          bold: true,
          color: C.forest,
        },
      },
    ],
    {
      x: wsX + 0.14,
      y: wsY + 0.1,
      w: wsW - 0.28,
      h: wsH - 0.2,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.22,
    }
  );

  // Plotted Brand Logo Pins (All 7 Brands)
  for (const brand of brands) {
    const isOurBrand = Boolean(brand.isOurBrand);
    const pinCx = mapX + mapW * (brand.xPercent / 100);
    const pinCy = mapY + mapH * (brand.yPercent / 100);

    const plateW = isOurBrand ? 1.52 : 1.06;
    const plateH = isOurBrand ? 0.56 : 0.42;
    const labelH = brand.subNote ? 0.34 : 0.21;
    const gapBelowPlate = 0.04;
    const totalPinH = plateH + gapBelowPlate + labelH;

    const plateX = pinCx - plateW / 2;
    const plateY = pinCy - totalPinH / 2;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: plateX,
      y: plateY,
      w: plateW,
      h: plateH,
      rectRadius: 0.08,
      fill: { color: stripHash(brand.plateBg) },
      line: {
        color: isOurBrand ? C.cream : C.line,
        width: isOurBrand ? 1.6 : 0.9,
      },
      shadow: CARD_SHADOW,
    });

    const logo = await preparePptxImage(brand.logoSrc, {
      mode: 'contain',
      knockoutWhite: brand.key === 'walls',
      maxDimension: 500,
    });
    const logoBox = fitContainRect(
      {
        x: plateX + 0.08,
        y: plateY + 0.05,
        w: plateW - 0.16,
        h: plateH - 0.1,
      },
      logo.width,
      logo.height
    );
    slide.addImage({ data: logo.dataUrl, ...logoBox });

    const labelText =
      brand.key === 'vinamilk'
        ? `Vinamilk* ${brand.priceLabel}`
        : brand.priceLabel;

    const badgeW = isOurBrand
      ? 1.46
      : brand.key === 'vinamilk'
        ? 1.56
        : 1.06;
    const badgeX = pinCx - badgeW / 2;
    const badgeY = plateY + plateH + gapBelowPlate;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: badgeX,
      y: badgeY,
      w: badgeW,
      h: labelH,
      rectRadius: 0.05,
      fill: isOurBrand
        ? { color: C.cream }
        : { color: C.warmWhite, transparency: 12 },
      line: isOurBrand
        ? { color: C.deep, width: 0.8 }
        : { type: 'none' },
    });

    const runs: PptxGenJS.TextProps[] = [
      {
        text: brand.subNote ? `${labelText}\n` : labelText,
        options: {
          fontFace: FONT_MAIN,
          fontSize: isOurBrand ? 8.8 : 8.5,
          bold: true,
          color: isOurBrand ? C.terracotta : C.ink,
        },
      },
    ];
    if (brand.subNote) {
      runs.push({
        text: brand.subNote,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8,
          bold: true,
          color: C.terracotta,
        },
      });
    }

    slide.addText(runs, {
      x: badgeX + 0.02,
      y: badgeY,
      w: badgeW - 0.04,
      h: labelH,
      align: 'center',
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.05,
    });
  }

  // Quiet Footnote at Bottom-Right of Canvas
  slide.addText(footnote, {
    x: mapX + mapW - 4.45,
    y: mapY + mapH - 0.24,
    w: 4.32,
    h: 0.2,
    fontFace: FONT_MAIN,
    fontSize: 8,
    bold: true,
    color: C.muted,
    align: 'right',
    valign: 'bottom',
    margin: 0,
  });

  await addKeyTakeawayBanner(pptx, slide, keyTakeaway);
}

export async function buildSlide6SwotAnalysis(pptx: PptxGenJS): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '03',
    'Brand',
    'Audit',
    SLIDE_6_SWOT_DATA.actionTitle,
    21
  );

  const { quadrants, keyTakeaway } = SLIDE_6_SWOT_DATA;

  const topY = 0.98;
  const totalH = 5.36;
  const gapX = 0.2;
  const gapY = 0.18;
  const cardW = (CONTENT_W - gapX) / 2;
  const cardH = (totalH - gapY) / 2;

  quadrants.forEach((quad, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const qx = MARGIN_X + col * (cardW + gapX);
    const qy = topY + row * (cardH + gapY);
    const accentHex = stripHash(quad.accentColor);
    const borderHex = stripHash(quad.headerBorder);

    // Quadrant Card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: qx,
      y: qy,
      w: cardW,
      h: cardH,
      rectRadius: 0.14,
      fill: { color: stripHash(quad.surfaceBg) },
      line: { color: C.line, width: 1 },
      shadow: CARD_SHADOW,
    });

    // Quadrant Header: Letter + Title on Left, Axis Tag on Right
    slide.addText(
      [
        {
          text: `${quad.letter}  `,
          options: {
            fontFace: FONT_CONDENSED,
            fontSize: 21,
            color: accentHex,
          },
        },
        {
          text: quad.label,
          options: {
            fontFace: FONT_MAIN,
            fontSize: 13.5,
            bold: true,
            color: C.ink,
          },
        },
      ],
      {
        x: qx + 0.22,
        y: qy + 0.1,
        w: cardW - 2.1,
        h: 0.36,
        valign: 'middle',
        margin: 0,
      }
    );

    slide.addText(quad.axisTag, {
      x: qx + cardW - 1.9,
      y: qy + 0.12,
      w: 1.68,
      h: 0.32,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: C.muted,
      align: 'right',
      valign: 'middle',
      margin: 0,
    });

    // Colored 2pt Header Divider Line
    slide.addShape(pptx.ShapeType.line, {
      x: qx + 0.22,
      y: qy + 0.5,
      w: cardW - 0.44,
      h: 0,
      line: { color: borderHex, width: 2 },
    });

    // Editable Bulleted Items List (Top-aligned cleanly right under divider)
    const listRuns: PptxGenJS.TextProps[] = [];
    const isFourItems = quad.items.length >= 4;
    quad.items.forEach((item, i) => {
      const isLastItem = i === quad.items.length - 1;
      listRuns.push({
        text: `${item.title}: `,
        options: {
          bullet: { code: '25CF', indent: 12 },
          fontFace: FONT_MAIN,
          fontSize: isFourItems ? 10.5 : 11.2,
          bold: true,
          color: C.ink,
          paraSpaceAfter: isFourItems ? 5 : 9,
        },
      });
      listRuns.push({
        text: item.description,
        options: {
          fontFace: FONT_MAIN,
          fontSize: isFourItems ? 10.5 : 11.2,
          bold: false,
          color: C.forest,
          breakLine: !isLastItem,
        },
      });
    });

    slide.addText(listRuns, {
      x: qx + 0.22,
      y: qy + 0.62,
      w: cardW - 0.44,
      h: cardH - 0.72,
      valign: 'top',
      margin: 0,
      lineSpacingMultiple: isFourItems ? 1.18 : 1.24,
    });
  });

  await addKeyTakeawayBanner(pptx, slide, keyTakeaway);
}
