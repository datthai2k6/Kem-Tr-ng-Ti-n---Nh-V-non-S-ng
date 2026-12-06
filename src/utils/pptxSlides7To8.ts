import PptxGenJS from 'pptxgenjs';
import { SLIDE_7_DATA, SLIDE_8_DATA, type Slide8PackagingCard } from '../data/deckData';
import { fitContainRect, preparePptxImage } from './pptxAssets';
import {
  C,
  CARD_SHADOW,
  CONTENT_W,
  FONT_CONDENSED,
  FONT_MAIN,
  initSlideChrome,
  MARGIN_X,
  SLIDE_H,
} from './pptxShared';

export async function buildSlide7ProductConcept(
  pptx: PptxGenJS,
  activeCardIndex = 0
): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '04',
    'Product',
    'Concept',
    SLIDE_7_DATA.actionTitle,
    22,
    {
      src: SLIDE_7_DATA.headerLogoSrc,
      knockoutBlack: true,
      trimTransparent: true,
      bgPatternSrc: SLIDE_7_DATA.bgPatternSrc,
    }
  );

  const {
    coverCardLogoSrc,
    section1Title,
    section1Tag,
    conceptDefinition,
    rtbSectionTitle,
    rtbs,
    benefitsSectionTitle,
    benefitsSectionTag,
    functionalBenefits,
    emotionalBenefits,
    flavors,
  } = SLIDE_7_DATA;

  const totalCards = flavors.length + 1;
  const safeIdx = ((activeCardIndex % totalCards) + totalCards) % totalCards;
  const activeFlavor = safeIdx > 0 ? flavors[safeIdx - 1] : null;
  const nextFlavor1 = flavors[safeIdx % flavors.length];
  const nextFlavor2 = flavors[(safeIdx + 1) % flavors.length];

  const topY = 0.96;
  const bodyH = SLIDE_H - topY - 0.18; // ~6.36"
  const colGap = 0.28;
  const leftW = (CONTENT_W - colGap) * 0.62;
  const rightW = CONTENT_W - colGap - leftW;
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // =========================================================================
  // COLUMN 1: TOP SPLIT (Concept Left + Consolidated RTBs Right) + BENEFITS
  // =========================================================================
  const rowGap = 0.16;
  const topRowH = (bodyH - rowGap) * 0.42;
  const botRowH = bodyH - rowGap - topRowH;
  const botRowY = topY + topRowH + rowGap;

  const topColGap = 0.16;
  const conceptW = (leftW - topColGap) * 0.44;
  const rtbW = leftW - topColGap - conceptW;
  const rtbX = leftX + conceptW + topColGap;

  // 1. Narrowed Concept Definition
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: topY,
    w: conceptW,
    h: topRowH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });
  slide.addText(section1Title, {
    x: leftX + 0.18,
    y: topY + 0.12,
    w: conceptW - 0.36,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 13,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(section1Tag, {
    x: leftX + 0.18,
    y: topY + 0.38,
    w: conceptW - 0.36,
    h: 0.22,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.deep,
    margin: 0,
  });
  slide.addText(conceptDefinition, {
    x: leftX + 0.18,
    y: topY + 0.62,
    w: conceptW - 0.36,
    h: topRowH - 0.74,
    fontFace: FONT_MAIN,
    fontSize: 10.6,
    bold: false,
    color: C.ink,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.28,
  });

  // 2. Consolidated Reasons to Believe (RTBs)
  slide.addShape(pptx.ShapeType.roundRect, {
    x: rtbX,
    y: topY,
    w: rtbW,
    h: topRowH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });
  slide.addText(rtbSectionTitle, {
    x: rtbX + 0.18,
    y: topY + 0.12,
    w: rtbW - 0.36,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 13,
    bold: true,
    color: C.ink,
    margin: 0,
  });

  const rtbStartY = topY + 0.46;
  const rtbGap = 0.08;
  const rtbCardH = (topRowH - 0.58 - rtbGap * (rtbs.length - 1)) / rtbs.length;

  rtbs.forEach((rtb, idx) => {
    const ry = rtbStartY + idx * (rtbCardH + rtbGap);
    slide.addShape(pptx.ShapeType.roundRect, {
      x: rtbX + 0.18,
      y: ry,
      w: rtbW - 0.36,
      h: rtbCardH,
      rectRadius: 0.09,
      fill: { color: C.white },
      line: { color: C.line, width: 0.8 },
    });
    slide.addText(rtb.number, {
      x: rtbX + 0.24,
      y: ry,
      w: 0.38,
      h: rtbCardH,
      fontFace: FONT_CONDENSED,
      fontSize: 17,
      color: C.deep,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    slide.addText(rtb.title, {
      x: rtbX + 0.66,
      y: ry + 0.03,
      w: rtbW - 0.9,
      h: rtbCardH - 0.06,
      fontFace: FONT_MAIN,
      fontSize: 10.2,
      bold: true,
      color: C.ink,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.15,
    });
  });

  // 3. Full-Width Consumer Benefits & Future Desire
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: botRowY,
    w: leftW,
    h: botRowH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });
  slide.addText(benefitsSectionTitle, {
    x: leftX + 0.2,
    y: botRowY + 0.12,
    w: 4.8,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 13.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(benefitsSectionTag, {
    x: leftX + leftW - 3.1,
    y: botRowY + 0.14,
    w: 2.9,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 10,
    bold: true,
    color: C.deep,
    align: 'right',
    margin: 0,
  });

  const subGap = 0.14;
  const subW = (leftW - 0.4 - subGap) / 2;
  const subY = botRowY + 0.48;
  const subH = botRowH - 0.62;

  // Functional Benefits sub-card
  const fnX = leftX + 0.2;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: fnX,
    y: subY,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.8 },
  });
  slide.addText('FUNCTIONAL BENEFITS', {
    x: fnX + 0.16,
    y: subY + 0.12,
    w: subW - 0.32,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 10.8,
    bold: true,
    color: C.deep,
    margin: 0,
  });
  const fnRuns: PptxGenJS.TextProps[] = [];
  functionalBenefits.forEach((b, idx) => {
    if (idx > 0) {
      fnRuns.push({ text: '\n', options: { fontSize: 7 } });
    }
    fnRuns.push({
      text: `• ${b.title}: `,
      options: { fontFace: FONT_MAIN, fontSize: 10.5, bold: true, color: C.ink },
    });
    fnRuns.push({
      text: `${b.description}${idx < functionalBenefits.length - 1 ? '\n' : ''}`,
      options: { fontFace: FONT_MAIN, fontSize: 10.2, bold: false, color: C.forest },
    });
  });
  slide.addText(fnRuns, {
    x: fnX + 0.16,
    y: subY + 0.42,
    w: subW - 0.32,
    h: subH - 0.52,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.24,
  });

  // Emotional Benefits sub-card
  const emX = fnX + subW + subGap;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: emX,
    y: subY,
    w: subW,
    h: subH,
    rectRadius: 0.1,
    fill: { color: C.mintTint },
    line: { color: C.deep, width: 0.7, transparency: 55 },
  });
  slide.addText('EMOTIONAL & FUTURE DESIRE', {
    x: emX + 0.16,
    y: subY + 0.12,
    w: subW - 0.32,
    h: 0.26,
    fontFace: FONT_MAIN,
    fontSize: 10.8,
    bold: true,
    color: C.deep,
    margin: 0,
  });
  const emRuns: PptxGenJS.TextProps[] = [];
  emotionalBenefits.forEach((b, idx) => {
    if (idx > 0) {
      emRuns.push({ text: '\n\n', options: { fontSize: 9 } });
    }
    emRuns.push({
      text: `• ${b.title}: `,
      options: { fontFace: FONT_MAIN, fontSize: 11, bold: true, color: C.ink },
    });
    emRuns.push({
      text: b.description,
      options: { fontFace: FONT_MAIN, fontSize: 10.6, bold: false, color: C.forest },
    });
  });
  slide.addText(emRuns, {
    x: emX + 0.16,
    y: subY + 0.42,
    w: subW - 0.32,
    h: subH - 0.52,
    valign: 'middle',
    margin: 0,
    lineSpacingMultiple: 1.28,
  });

  // =========================================================================
  // COLUMN 2: Classic Rounded-Rectangle Flavor Card Deck
  // =========================================================================
  const cardPadRight = 0.22;
  const stackW = rightW - cardPadRight;
  const stackH = bodyH - 0.14;
  const stackX = rightX;
  const stackY = topY + 0.04;

  // Backmost peek card 2
  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX + 0.18,
    y: stackY + 0.1,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: nextFlavor2.bannerBg.replace('#', '') },
    line: { color: C.cream, width: 3.5, transparency: 20 },
    rotate: 2.5,
  });

  // Mid peek card 1
  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX + 0.09,
    y: stackY + 0.05,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: nextFlavor1.bannerBg.replace('#', '') },
    line: { color: C.cream, width: 3.5, transparency: 8 },
    rotate: 1.2,
  });

  // Active Front Card Cream Border Frame
  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX,
    y: stackY,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: C.cream },
    line: { color: C.cream, width: 1.2 },
    shadow: CARD_SHADOW,
  });

  const framePad = 0.08;
  const innerX = stackX + framePad;
  const innerY = stackY + framePad;
  const innerW = stackW - framePad * 2;
  const innerH = stackH - framePad * 2;

  if (activeFlavor === null) {
    // Cover Card (Index 0): Seamless Forest Green + Centered Unclipped Gold Emblem
    slide.addShape(pptx.ShapeType.roundRect, {
      x: innerX,
      y: innerY,
      w: innerW,
      h: innerH,
      rectRadius: 0.14,
      fill: { color: '0D3D12' },
      line: { type: 'none' },
    });

    const coverAsset = await preparePptxImage(coverCardLogoSrc, {
      mode: 'contain',
      trimTransparent: true,
      maxDimension: 1200,
    });
    const coverPadX = 0.24;
    const coverPadY = 0.36;
    const coverRect = fitContainRect(
      {
        x: innerX + coverPadX,
        y: innerY + coverPadY,
        w: innerW - coverPadX * 2,
        h: innerH - coverPadY * 2,
      },
      coverAsset.width,
      coverAsset.height
    );
    slide.addImage({
      data: coverAsset.dataUrl,
      ...coverRect,
    });
  } else {
    // Active Regional Flavor Card (Index 1..4)
    const bannerH = 0.68;
    const footerH = 0.92;
    const imgY = innerY + bannerH;
    const imgH = innerH - bannerH - footerH;

    slide.addShape(pptx.ShapeType.rect, {
      x: innerX,
      y: innerY,
      w: innerW,
      h: bannerH,
      fill: { color: activeFlavor.bannerBg.replace('#', '') },
      line: { type: 'none' },
    });
    slide.addText(activeFlavor.shortTitle, {
      x: innerX + 0.18,
      y: innerY,
      w: innerW - 0.72,
      h: bannerH,
      fontFace: FONT_CONDENSED,
      fontSize: 23,
      color: C.cream,
      valign: 'middle',
      margin: 0,
      shadow: {
        type: 'outer',
        color: C.ink,
        blur: 0,
        offset: 1.5,
        angle: 45,
        opacity: 0.45,
      },
    });
    slide.addText(`${safeIdx}/${flavors.length}`, {
      x: innerX + innerW - 0.64,
      y: innerY,
      w: 0.48,
      h: bannerH,
      fontFace: FONT_MAIN,
      fontSize: 10.5,
      bold: true,
      color: C.cream,
      align: 'right',
      valign: 'middle',
      margin: 0,
    });

    slide.addShape(pptx.ShapeType.rect, {
      x: innerX,
      y: imgY,
      w: innerW,
      h: imgH,
      fill: { color: 'EAEAEA' },
      line: { type: 'none' },
    });
    const scoopAsset = await preparePptxImage(activeFlavor.scoopSrc, {
      mode: 'cover',
      cropRect: { x: 0.14, y: 0.14, w: 0.84, h: 0.61 },
      targetAspect: innerW / imgH,
      focusX: 0.45,
      focusY: 0.5,
      maxDimension: 1200,
    });
    slide.addImage({
      data: scoopAsset.dataUrl,
      x: innerX,
      y: imgY,
      w: innerW,
      h: imgH,
    });

    const footY = imgY + imgH;
    slide.addShape(pptx.ShapeType.rect, {
      x: innerX,
      y: footY,
      w: innerW,
      h: footerH,
      fill: { color: C.white },
      line: { color: C.line, width: 0.6 },
    });
    slide.addText(
      [
        {
          text: `${activeFlavor.region.toUpperCase()}\n`,
          options: { fontFace: FONT_MAIN, fontSize: 10, bold: true, color: C.muted },
        },
        {
          text: activeFlavor.name,
          options: { fontFace: FONT_MAIN, fontSize: 16, bold: true, color: C.deep },
        },
      ],
      {
        x: innerX + 0.18,
        y: footY + 0.08,
        w: innerW - 0.36,
        h: footerH - 0.16,
        valign: 'middle',
        margin: 0,
        lineSpacingMultiple: 1.2,
      }
    );
  }

  // Attach full RTB Speaker Notes into Slide 04.1 PowerPoint presenter notes
  const speakerNotes = rtbs
    .map((r) => `RTB ${r.number} — ${r.title}: ${r.speakerNote}`)
    .join('\n');
  slide.addNotes(speakerNotes);
}

function getPackagingCropConfig(id: Slide8PackagingCard['id']): {
  mode: 'contain' | 'cover';
  cropRect?: { x: number; y: number; w: number; h: number };
  backdropHex: string;
} {
  switch (id) {
    case 'cups':
      return {
        mode: 'contain',
        backdropHex: 'DEDFDD',
      };
    case 'sticks':
      return {
        mode: 'contain',
        backdropHex: 'D3D4D1',
      };
    case 'family-box':
      return {
        mode: 'cover',
        cropRect: { x: 0.05, y: 0.16, w: 0.94, h: 0.69 },
        backdropHex: 'E2D5C2',
      };
  }
}

export async function buildSlide8ConsumerValuePackaging(
  pptx: PptxGenJS,
  activeCardIndex = 0
): Promise<void> {
  const slide = pptx.addSlide();
  await initSlideChrome(
    pptx,
    slide,
    '04',
    'Product',
    'Concept',
    SLIDE_8_DATA.actionTitle,
    22,
    {
      src: SLIDE_8_DATA.headerLogoSrc,
      knockoutBlack: true,
      trimTransparent: true,
      bgPatternSrc: SLIDE_8_DATA.bgPatternSrc,
    }
  );

  const {
    portfolioSectionTitle,
    priceRangeTag,
    winMartLogoSrc,
    winMartPlusLogoSrc,
    unifiedRows,
    packagingSectionTitle,
    packagingCards,
    keyTakeaway,
  } = SLIDE_8_DATA;

  const totalCards = packagingCards.length;
  const safeIdx = ((activeCardIndex % totalCards) + totalCards) % totalCards;
  const activeCard = packagingCards[safeIdx];
  const nextCard1 = packagingCards[(safeIdx + 1) % totalCards];
  const nextCard2 = packagingCards[(safeIdx + 2) % totalCards];

  const topY = 0.94;
  const ktH = 0.68;
  const ktY = SLIDE_H - ktH - 0.16;
  const bodyH = ktY - topY - 0.14; // ~5.58"
  const colGap = 0.24;
  const leftW = (CONTENT_W - colGap) * 0.64;
  const rightW = CONTENT_W - colGap - leftW;
  const leftX = MARGIN_X;
  const rightX = leftX + leftW + colGap;

  // =========================================================================
  // COLUMN 1: 1. Multi-Format Portfolio, Pricing & Distribution (Full Height)
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: leftX,
    y: topY,
    w: leftW,
    h: bodyH,
    rectRadius: 0.14,
    fill: { color: C.paper },
    line: { color: C.line, width: 1 },
    shadow: CARD_SHADOW,
  });

  slide.addText(portfolioSectionTitle, {
    x: leftX + 0.22,
    y: topY + 0.14,
    w: 5.4,
    h: 0.32,
    fontFace: FONT_MAIN,
    fontSize: 14.5,
    bold: true,
    color: C.ink,
    margin: 0,
  });
  slide.addText(priceRangeTag, {
    x: leftX + leftW - 2.4,
    y: topY + 0.15,
    w: 2.18,
    h: 0.3,
    fontFace: FONT_MAIN,
    fontSize: 12.5,
    bold: true,
    color: C.deep,
    align: 'right',
    margin: 0,
  });

  const tblX = leftX + 0.22;
  const tblY = topY + 0.56;
  const tblW = leftW - 0.44;
  const tblH = bodyH - 0.74;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: tblX,
    y: tblY,
    w: tblW,
    h: tblH,
    rectRadius: 0.1,
    fill: { color: C.white },
    line: { color: C.line, width: 0.9 },
  });

  const hdrH = 0.38;
  slide.addShape(pptx.ShapeType.rect, {
    x: tblX + 0.01,
    y: tblY + 0.01,
    w: tblW - 0.02,
    h: hdrH,
    fill: { color: C.mintTint },
    line: { color: C.line, width: 0.6 },
  });

  const col1W = tblW * 0.48;
  const col2W = tblW * 0.2;
  const col3W = tblW - col1W - col2W;

  slide.addText('PRODUCT FORMAT', {
    x: tblX + 0.16,
    y: tblY + 0.01,
    w: col1W - 0.16,
    h: hdrH,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.forest,
    valign: 'middle',
    margin: 0,
  });
  slide.addText('PRICE (VND)', {
    x: tblX + col1W,
    y: tblY + 0.01,
    w: col2W - 0.12,
    h: hdrH,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.forest,
    align: 'right',
    valign: 'middle',
    margin: 0,
  });
  slide.addText('DISTRIBUTION CHANNEL', {
    x: tblX + col1W + col2W + 0.16,
    y: tblY + 0.01,
    w: col3W - 0.24,
    h: hdrH,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: C.forest,
    valign: 'middle',
    margin: 0,
  });

  const wmAsset = await preparePptxImage(winMartLogoSrc, {
    mode: 'contain',
    borderRadiusPx: 10,
    maxDimension: 450,
  });
  const wmPlusAsset = await preparePptxImage(winMartPlusLogoSrc, {
    mode: 'contain',
    borderRadiusPx: 10,
    maxDimension: 450,
  });

  const rowH = (tblH - hdrH - 0.04) / unifiedRows.length;
  unifiedRows.forEach((row, idx) => {
    const ry = tblY + hdrH + idx * rowH;

    if (row.channelType === 'modern-retail') {
      slide.addShape(pptx.ShapeType.rect, {
        x: tblX + 0.01,
        y: ry,
        w: tblW - 0.02,
        h: rowH,
        fill: { color: C.cream, transparency: 72 },
        line: { type: 'none' },
      });
    }

    if (idx > 0) {
      slide.addShape(pptx.ShapeType.line, {
        x: tblX + 0.14,
        y: ry,
        w: tblW - 0.28,
        h: 0,
        line: { color: C.line, width: 0.6 },
      });
    }

    const formatRuns = row.viLabel
      ? [
          {
            text: `${row.format} `,
            options: { fontFace: FONT_MAIN, fontSize: 11, bold: true, color: C.ink },
          },
          {
            text: `(${row.viLabel})`,
            options: { fontFace: FONT_MAIN, fontSize: 9.8, bold: false, color: C.muted },
          },
        ]
      : [
          {
            text: row.format,
            options: { fontFace: FONT_MAIN, fontSize: 11, bold: true, color: C.ink },
          },
        ];

    slide.addText(formatRuns, {
      x: tblX + 0.16,
      y: ry,
      w: col1W - 0.14,
      h: rowH,
      valign: 'middle',
      margin: 0,
    });

    slide.addText(row.price, {
      x: tblX + col1W,
      y: ry,
      w: col2W - 0.12,
      h: rowH,
      fontFace: FONT_MAIN,
      fontSize: 11.2,
      bold: true,
      color: C.deep,
      align: 'right',
      valign: 'middle',
      margin: 0,
    });

    if (row.channelType === 'on-premise') {
      slide.addText(row.channelLabel, {
        x: tblX + col1W + col2W + 0.16,
        y: ry,
        w: col3W - 0.24,
        h: rowH,
        fontFace: FONT_MAIN,
        fontSize: 10.2,
        bold: true,
        color: C.forest,
        valign: 'middle',
        margin: 0,
      });
    } else {
      const logoH = Math.min(0.24, rowH * 0.44);
      const logoY = ry + (rowH - logoH) / 2;
      const wmRect = fitContainRect(
        { x: tblX + col1W + col2W + 0.14, y: logoY, w: 0.52, h: logoH },
        wmAsset.width,
        wmAsset.height
      );
      const wmPlusRect = fitContainRect(
        { x: tblX + col1W + col2W + 0.7, y: logoY, w: 0.56, h: logoH },
        wmPlusAsset.width,
        wmPlusAsset.height
      );
      slide.addImage({ data: wmAsset.dataUrl, ...wmRect });
      slide.addImage({ data: wmPlusAsset.dataUrl, ...wmPlusRect });

      slide.addText(row.channelLabel, {
        x: tblX + col1W + col2W + 1.32,
        y: ry,
        w: col3W - 1.4,
        h: rowH,
        fontFace: FONT_MAIN,
        fontSize: 9,
        bold: true,
        color: C.forest,
        valign: 'middle',
        margin: 0,
      });
    }
  });

  // =========================================================================
  // COLUMN 2: 2. PACKAGING (CLASSIC ROUNDED-RECTANGLE MOCKUP DECK)
  // =========================================================================
  const cardPadRight = 0.2;
  const stackW = rightW - cardPadRight;
  const stackH = bodyH - 0.1;
  const stackX = rightX;
  const stackY = topY + 0.03;

  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX + 0.16,
    y: stackY + 0.09,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: nextCard2.bannerBg.replace('#', '') },
    line: { color: C.cream, width: 3.5, transparency: 20 },
    rotate: 2.5,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX + 0.08,
    y: stackY + 0.04,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: nextCard1.bannerBg.replace('#', '') },
    line: { color: C.cream, width: 3.5, transparency: 8 },
    rotate: 1.2,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: stackX,
    y: stackY,
    w: stackW,
    h: stackH,
    rectRadius: 0.18,
    fill: { color: C.cream },
    line: { color: C.cream, width: 1.2 },
    shadow: CARD_SHADOW,
  });

  const framePad = 0.08;
  const innerX = stackX + framePad;
  const innerY = stackY + framePad;
  const innerW = stackW - framePad * 2;
  const innerH = stackH - framePad * 2;

  const bannerH = 0.68;
  const footerH = 0.72;
  const imgY = innerY + bannerH;
  const imgH = innerH - bannerH - footerH;

  slide.addShape(pptx.ShapeType.rect, {
    x: innerX,
    y: innerY,
    w: innerW,
    h: bannerH,
    fill: { color: activeCard.bannerBg.replace('#', '') },
    line: { type: 'none' },
  });
  slide.addText(
    [
      {
        text: `${packagingSectionTitle.toUpperCase()}\n`,
        options: {
          fontFace: FONT_MAIN,
          fontSize: 8.5,
          bold: true,
          color: C.cream,
          transparency: 15,
        },
      },
      {
        text: activeCard.bannerTitle,
        options: { fontFace: FONT_CONDENSED, fontSize: 19, color: C.cream },
      },
    ],
    {
      x: innerX + 0.18,
      y: innerY + 0.04,
      w: innerW - 0.72,
      h: bannerH - 0.08,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.05,
    }
  );
  slide.addText(`${safeIdx + 1}/${totalCards}`, {
    x: innerX + innerW - 0.62,
    y: innerY,
    w: 0.46,
    h: bannerH,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: C.cream,
    align: 'right',
    valign: 'middle',
    margin: 0,
  });

  const cropCfg = getPackagingCropConfig(activeCard.id);
  slide.addShape(pptx.ShapeType.rect, {
    x: innerX,
    y: imgY,
    w: innerW,
    h: imgH,
    fill: { color: cropCfg.backdropHex },
    line: { type: 'none' },
  });

  const pkgAsset = await preparePptxImage(activeCard.imageSrc, {
    mode: cropCfg.mode,
    cropRect: cropCfg.cropRect,
    targetAspect: innerW / imgH,
    focusX: 0.5,
    focusY: 0.5,
    maxDimension: 1200,
  });

  if (cropCfg.mode === 'cover') {
    slide.addImage({
      data: pkgAsset.dataUrl,
      x: innerX,
      y: imgY,
      w: innerW,
      h: imgH,
    });
  } else {
    const pkgRect = fitContainRect(
      { x: innerX, y: imgY, w: innerW, h: imgH },
      pkgAsset.width,
      pkgAsset.height
    );
    slide.addImage({ data: pkgAsset.dataUrl, ...pkgRect });
  }

  const footY = imgY + imgH;
  slide.addShape(pptx.ShapeType.rect, {
    x: innerX,
    y: footY,
    w: innerW,
    h: footerH,
    fill: { color: C.white },
    line: { color: C.line, width: 0.6 },
  });
  slide.addText(
    [
      {
        text: `${activeCard.channelTag}\n`,
        options: { fontFace: FONT_MAIN, fontSize: 8.8, bold: true, color: C.muted },
      },
      {
        text: activeCard.formatName,
        options: { fontFace: FONT_MAIN, fontSize: 13.5, bold: true, color: C.deep },
      },
    ],
    {
      x: innerX + 0.16,
      y: footY + 0.06,
      w: innerW - 0.32,
      h: footerH - 0.12,
      valign: 'middle',
      margin: 0,
      lineSpacingMultiple: 1.18,
    }
  );

  // =========================================================================
  // BOTTOM KEY TAKEAWAY SYNTHESIS BANNER
  // =========================================================================
  slide.addShape(pptx.ShapeType.roundRect, {
    x: MARGIN_X,
    y: ktY,
    w: CONTENT_W,
    h: ktH,
    rectRadius: 0.12,
    fill: { color: C.cream },
    line: { color: C.deep, width: 1.5 },
    shadow: CARD_SHADOW,
  });

  const stampAsset = await preparePptxImage(
    '/assets/aistudio/stamp-35trangtien_4c4e3daf.png',
    { maxDimension: 300 }
  );
  const stampRect = fitContainRect(
    { x: MARGIN_X + 0.18, y: ktY + 0.08, w: 0.52, h: ktH - 0.16 },
    stampAsset.width,
    stampAsset.height
  );
  slide.addImage({ data: stampAsset.dataUrl, ...stampRect, rotate: -6 });

  slide.addText(
    [
      {
        text: 'KEY TAKEAWAY:  ',
        options: { fontFace: FONT_MAIN, fontSize: 12.5, bold: true, color: C.deep },
      },
      {
        text: keyTakeaway,
        options: { fontFace: FONT_MAIN, fontSize: 12.5, bold: true, color: C.ink },
      },
    ],
    {
      x: MARGIN_X + 0.84,
      y: ktY + 0.08,
      w: CONTENT_W - 1.04,
      h: ktH - 0.16,
      valign: 'middle',
      margin: 0,
    }
  );
}
