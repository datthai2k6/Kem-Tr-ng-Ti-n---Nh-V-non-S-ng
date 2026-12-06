export interface DeckSection {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: 'ready' | 'upcoming';
}

export interface DeckSlide {
  slideIndex: number;
  sectionId: number;
  sectionCode: string;
  subSlideIndex: number;
  subSlideCount: number;
  title: string;
  subtitle: string;
  status: 'ready' | 'upcoming';
}

export const DECK_SECTIONS: DeckSection[] = [
  {
    id: 0,
    code: '00',
    title: 'Cover',
    shortTitle: 'Cover',
    subtitle: 'Kem Tràng Tiền · Nhã Vị Non Sông title cover',
    status: 'ready',
  },
  {
    id: 1,
    code: '01',
    title: 'Market Overview',
    shortTitle: 'Market Overview',
    subtitle: 'Market sizing, segments & consumer shifts',
    status: 'ready',
  },
  {
    id: 2,
    code: '02',
    title: 'Brand Overview',
    shortTitle: 'Brand Overview',
    subtitle: 'Brand overview, portfolio & current issues (2 slides)',
    status: 'ready',
  },
  {
    id: 3,
    code: '03',
    title: 'Brand Audit',
    shortTitle: 'Brand Audit',
    subtitle: 'Competitive landscape, positioning map & SWOT (3 slides)',
    status: 'ready',
  },
  {
    id: 4,
    code: '04',
    title: 'Product Concept',
    shortTitle: 'Product Concept',
    subtitle: 'Nhã Vị Non Sông concept, 4 flavors, RTBs & packaging (2 slides)',
    status: 'ready',
  },
  {
    id: 5,
    code: '05',
    title: 'Segmentation, Targeting & Positioning',
    shortTitle: 'STP',
    subtitle: 'Segmentation, targeting, persona & positioning (3 slides)',
    status: 'ready',
  },
  {
    id: 6,
    code: '06',
    title: 'Strategic Approach & Get–To–By',
    shortTitle: 'Strategic Approach',
    subtitle: 'Brand & consumer shift + Get–To–By statement',
    status: 'ready',
  },
  {
    id: 7,
    code: '07',
    title: 'IMC Execution',
    shortTitle: 'IMC',
    subtitle: 'IMC master plan & 3-phase rollout (4 slides)',
    status: 'ready',
  },
  {
    id: 8,
    code: '08',
    title: 'Budget Allocation',
    shortTitle: 'Budget Allocation',
    subtitle: '12-month IMC phasing & incremental Ops, R&D & Logistics budget',
    status: 'ready',
  },
  {
    id: 9,
    code: '09',
    title: 'Secret · Executive Summary',
    shortTitle: 'Secret',
    subtitle: 'Narrated closing synthesis film & full executive summary board',
    status: 'ready',
  },
  {
    id: 10,
    code: '10',
    title: 'Thank You',
    shortTitle: 'Thank You',
    subtitle: 'Closing gratitude & Q&A discussion session',
    status: 'ready',
  },
  {
    id: 11,
    code: '11',
    title: 'References',
    shortTitle: 'References',
    subtitle: 'Research citations, market sources & campaign references',
    status: 'ready',
  },
];

export const DECK_SLIDES: DeckSlide[] = [
  {
    slideIndex: 0,
    sectionId: 0,
    sectionCode: '00',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Cover · Kem Tràng Tiền — Nhã Vị Non Sông',
    subtitle:
      'Brand and Product Management · BPM 4 · Group 1 · Repositioning & Product Development',
    status: 'ready',
  },
  {
    slideIndex: 1,
    sectionId: 1,
    sectionCode: '01',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Market Overview',
    subtitle: 'Market sizing, segments & consumer shifts',
    status: 'ready',
  },
  {
    slideIndex: 2,
    sectionId: 2,
    sectionCode: '02',
    subSlideIndex: 1,
    subSlideCount: 2,
    title: 'Brand Overview & Portfolio Architecture',
    subtitle: '1958 heritage, 2020 visual refresh & Branded House portfolio',
    status: 'ready',
  },
  {
    slideIndex: 3,
    sectionId: 2,
    sectionCode: '02',
    subSlideIndex: 2,
    subSlideCount: 2,
    title: 'Current Brand Issues',
    subtitle: 'Declining share, flagship disruption & brand dilution',
    status: 'ready',
  },
  {
    slideIndex: 4,
    sectionId: 3,
    sectionCode: '03',
    subSlideIndex: 1,
    subSlideCount: 3,
    title: 'Competitive Landscape',
    subtitle: '7-brand benchmark across 6 core criteria',
    status: 'ready',
  },
  {
    slideIndex: 5,
    sectionId: 3,
    sectionCode: '03',
    subSlideIndex: 2,
    subSlideCount: 3,
    title: 'Competitive Positioning Map & Whitespace',
    subtitle: 'Price vs. cultural positioning & category gap',
    status: 'ready',
  },
  {
    slideIndex: 6,
    sectionId: 3,
    sectionCode: '03',
    subSlideIndex: 3,
    subSlideCount: 3,
    title: 'SWOT Analysis',
    subtitle: 'Strengths, weaknesses, opportunities & threats',
    status: 'ready',
  },
  {
    slideIndex: 7,
    sectionId: 4,
    sectionCode: '04',
    subSlideIndex: 1,
    subSlideCount: 2,
    title: 'Product Concept, Consumer Value & RTBs',
    subtitle: 'Nhã Vị Non Sông concept, consolidated RTBs, benefits & 4 hero flavors',
    status: 'ready',
  },
  {
    slideIndex: 8,
    sectionId: 4,
    sectionCode: '04',
    subSlideIndex: 2,
    subSlideCount: 2,
    title: 'Portfolio Architecture, Pricing & Packaging',
    subtitle: '7-format portfolio, 20k–60k VND pricing & packaging showcase',
    status: 'ready',
  },
  {
    slideIndex: 9,
    sectionId: 5,
    sectionCode: '05',
    subSlideIndex: 1,
    subSlideCount: 3,
    title: 'Segmentation & Targeting',
    subtitle: '2D market matrix, Heritage Sweet-Lovers profile & behavioral proof',
    status: 'ready',
  },
  {
    slideIndex: 10,
    sectionId: 5,
    sectionCode: '05',
    subSlideIndex: 2,
    subSlideCount: 3,
    title: 'Target Persona: Urban Heritage Sweet-Lovers',
    subtitle: 'Minh Anh (25) — Sweet-Lover & Household Dessert Initiator',
    status: 'ready',
  },
  {
    slideIndex: 11,
    sectionId: 5,
    sectionCode: '05',
    subSlideIndex: 3,
    subSlideCount: 3,
    title: 'Brand Positioning, Mantra & Value Proposition',
    subtitle: 'Master brand POPs/PODs, 1958 positioning & Nhã Vị Non Sông value',
    status: 'ready',
  },
  {
    slideIndex: 12,
    sectionId: 6,
    sectionCode: '06',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Strategic Approach & Get–To–By Statement',
    subtitle: 'Repositioning Kem Tràng Tiền via “Nhã Vị Non Sông”',
    status: 'ready',
  },
  {
    slideIndex: 13,
    sectionId: 7,
    sectionCode: '07',
    subSlideIndex: 1,
    subSlideCount: 4,
    title: 'IMC Master Plan Summary',
    subtitle: '12-month 3-phase rollout, key hooks & always-on engine',
    status: 'ready',
  },
  {
    slideIndex: 14,
    sectionId: 7,
    sectionCode: '07',
    subSlideIndex: 2,
    subSlideCount: 4,
    title: 'Phase 1: Awareness (Months 1–3)',
    subtitle: 'Tết & New Year Launch — SMART objectives, hero film & activation',
    status: 'ready',
  },
  {
    slideIndex: 15,
    sectionId: 7,
    sectionCode: '07',
    subSlideIndex: 3,
    subSlideCount: 4,
    title: 'Phase 2: Engage (Months 4–7)',
    subtitle: '30/4 Holiday & Peak Summer — Dinh Độc Lập cart, 35°C+ DOOH & 450g tub promo',
    status: 'ready',
  },
  {
    slideIndex: 16,
    sectionId: 7,
    sectionCode: '07',
    subSlideIndex: 4,
    subSlideCount: 4,
    title: 'Phase 3: Amplify (Months 8–12)',
    subtitle:
      '2/9 National Day, Mid-Autumn & Autumn Cốm — Ba Đình cart, Mid-Autumn UGC & WinMart receipt vouchers',
    status: 'ready',
  },
  {
    slideIndex: 17,
    sectionId: 8,
    sectionCode: '08',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Budget Allocation',
    subtitle:
      '12-month IMC plan (7.53B₫) + Ops, R&D & Logistics (2.31B₫) = 9.84B₫ Total',
    status: 'ready',
  },
  {
    slideIndex: 18,
    sectionId: 9,
    sectionCode: '09',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Secret · Executive Summary Film & Board',
    subtitle: 'Narrated closing synthesis & full strategic blueprint',
    status: 'ready',
  },
  {
    slideIndex: 19,
    sectionId: 10,
    sectionCode: '10',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'Thank You · Q&A Discussion',
    subtitle: 'Closing heritage gratitude & questions welcomed',
    status: 'ready',
  },
  {
    slideIndex: 20,
    sectionId: 11,
    sectionCode: '11',
    subSlideIndex: 1,
    subSlideCount: 1,
    title: 'References & Sources',
    subtitle: 'Research bibliography & primary industry citations',
    status: 'ready',
  },
];

export const SLIDE_0_COVER_DATA = {
  courseMeta:
    'Brand and Product Management  ·  BPM 4  ·  Group 1  ·  Repositioning & Product Development',
  logoSrc:
    '/assets/aistudio/logo_nh__v__non_s_ng_gold-Picsart-AiImageEnhancer_f4a227fe.png',
  logoAlt: 'Kem Tràng Tiền Since 1958 · Dòng Sản Phẩm Nhã Vị Non Sông',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  poeticLine: '“Giữ trọn phong vị, lưu giữ hồn di sản”',
};

export type SegmentId = 'impulse' | 'take-home';

export interface SegmentDetail {
  id: SegmentId;
  label: string;
  title: string;
  sharePercent: number;
  shareDisplay: string;
  cagr: string;
  drivers: string[];
  source: string;
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  productCaption: string;
}

export const SLIDE_1_DATA = {
  actionTitle:
    'Vietnamese FMCG Ice Cream Market Growth is slow down, driven by localized premiumization and Modern Trade expansion',
  marketGrowth: [
    {
      year: '2025',
      value: 276.0,
      label: '$276.0M',
      fill: '#5E9C4F',
    },
    {
      year: '2034F',
      value: 423.4,
      label: '$423.4M',
      fill: '#3C7424',
    },
  ],
  growthPhases: [
    {
      period: '2020–2025 Boom',
      cagr: '11.15% CAGR',
      note: 'Post-pandemic expansion surge',
    },
    {
      period: '2025–2034F Outlook',
      cagr: '7.39% CAGR',
      note: 'Steady normalized growth',
    },
  ],
  marketGrowthSource: 'Ken Research, 2025',
  segmentPieData: [
    { id: 'impulse', name: 'Impulse', value: 80, color: '#3C7424' },
    { id: 'take-home', name: 'Take-Home', value: 15, color: '#92A43A' },
    { id: 'other', name: 'Artisanal / Other', value: 5, color: '#D9D2C4' },
  ],
  segments: {
    impulse: {
      id: 'impulse' as SegmentId,
      label: 'Impulse (~80%)',
      title: '1.2 Impulse Ice Cream',
      sharePercent: 80,
      shareDisplay: '~80%',
      cagr: '6.99% CAGR',
      drivers: [
        'Category core growth engine',
        'Cultural flavors & multi-layered textures',
        'Social commerce vs. QSR soft-serve',
      ],
      source: 'Vyansa; Ken Research; Markntel, 2025',
      imageSrc: '/assets/aistudio/kem-que-tra-xanh-socola-1731732903_b515d358.png',
      imageAlt: 'Kem Tràng Tiền Trà Xanh Socola stick ice cream',
      secondaryImageSrc: '/assets/aistudio/image_ec61d964.png',
      secondaryImageAlt: 'Kem Tràng Tiền Cốm single-serve tub',
      productCaption: 'Stick & Tub',
    },
    'take-home': {
      id: 'take-home' as SegmentId,
      label: 'Take-Home (~15%)',
      title: '1.3 Take-Home Ice Cream',
      sharePercent: 15,
      shareDisplay: '~15%',
      cagr: '~5.0% CAGR',
      drivers: [
        'At-home family tubs & multi-packs',
        'Modern Retail & cold-delivery growth',
        'Planned household pantry occasions',
      ],
      source: 'Euromonitor; USDA, 2025',
      imageSrc: '/assets/aistudio/image_3a75011c.png',
      imageAlt: 'Kem Tràng Tiền Cacao take-home family tub',
      productCaption: 'Take-Home Tub',
    },
  } satisfies Record<SegmentId, SegmentDetail>,
  behavioralShifts: {
    sensoryPie: [
      { name: 'Prioritize Sensory Richness', value: 87, color: '#3C7424' },
      { name: 'Other Factors', value: 13, color: '#E4D8C0' },
    ],
    purchasingPowerPie: [
      { name: 'High-Income (38.9%)', value: 38.9, color: '#3C7424' },
      { name: 'Mid-Income (30.7%)', value: 30.7, color: '#5E9C4F' },
      { name: 'Mass / Budget (30.4%)', value: 30.4, color: '#E4D8C0' },
    ],
    naturalSugarPie: [
      { name: 'Willing to Try Natural Low-Sugar', value: 47, color: '#5E9C4F' },
      { name: 'Traditional Sweetness', value: 53, color: '#E4D8C0' },
    ],
    socialDiscoveryPie: [
      { name: 'Discover Desserts via Social Media', value: 80, color: '#3C7424' },
      { name: 'Offline / Other', value: 20, color: '#E4D8C0' },
    ],
  },
  keyTakeaway:
    'To capture future growth, brands must evolve beyond basic refreshment toward culturally authentic, texturally rich, and lower-sugar indulgence backed by Modern Trade accessibility and social-first visual appeal.',
};

export type BrandLineId = 'core' | 'bakery' | 'beverage';

export interface BrandPortfolioLine {
  id: BrandLineId;
  name: string;
  offerings: string;
  statusLabel: string;
  statusTier: 'core' | 'secondary' | 'discontinued';
  detailNote: string;
}

export const SLIDE_2_DATA = {
  actionTitle:
    'A heritage brand struggled to sustain non-core F&B extensions',
  heritage: {
    rootsYear: '1958',
    rootsLocation: '35 Tràng Tiền, Hanoi',
    rootsCopy:
      "Kem Tràng Tiền is a heritage ice cream brand recognised for its traditional flavours and association with Hanoi's culinary culture.",
    rootsSource: 'Official Website',
    refreshYear: '2020',
    refreshSource: 'Ocean Group, 2020',
    slogan: 'Hương vị vượt thời gian',
    sloganTranslation: 'Timeless Taste',
    refreshSummary:
      'Repositioned under Ocean Group to blend Hanoi heritage nostalgia with modern appeal across emblem, packaging, and stores.',
    visualsLabel: 'Visuals',
    visualsCopy:
      'Ice cream bar emblem framed by the historic building’s arches in signature heritage green.',
    packagingLabel: 'Packaging & Store',
    packagingCopy:
      'Kraft-inspired packaging paired with vintage typography.',
    packagingImageSrc: '/assets/aistudio/image_e5b08039.png',
    packagingImageAlt:
      'Kem Tràng Tiền 2020 Kraft-inspired packaging lineup featuring historic building arches and heritage green accents',
  },
  coreOfferingsMedia: [
    {
      label: 'Kem Que',
      subLabel: 'Sticks',
      src: '/assets/aistudio/kem-que-tra-xanh-socola-1731732903_b515d358.png',
      alt: 'Kem que Tràng Tiền Trà Xanh Socola',
      isCutout: true,
    },
    {
      label: 'Kem Ốc Quế',
      subLabel: 'Cones',
      src: '/assets/aistudio/image_58861796.png',
      alt: 'Kem ốc quế Tràng Tiền Cốm',
      isCutout: false,
    },
    {
      label: 'Kem Mochi',
      subLabel: 'Mochi',
      src: '/assets/aistudio/kem-mochi-mo-tay-1671530155_fe6ebe95.png',
      alt: 'Kem mochi Tràng Tiền Mơ Tây',
      isCutout: true,
    },
    {
      label: 'Kem Hộp Nhỏ',
      subLabel: 'Cups (85g)',
      src: '/assets/aistudio/trang-tien-com-small-tub_ddf45f54.png',
      secondarySrc: '/assets/aistudio/trang-tien-vani-impulse-tub_422aea79.png',
      alt: 'Kem hộp nhỏ Tràng Tiền 85g Cốm & Vani',
      isCutout: true,
    },
    {
      label: 'Kem Hộp Lớn',
      subLabel: 'Tub (450g)',
      src: '/assets/aistudio/trang-tien-take-home-tub_258460dd.png',
      alt: 'Kem hộp Tràng Tiền Đậu Xanh 450g',
      isCutout: true,
    },
  ],
  bakeryItems: [
    {
      id: 'banh-mi',
      caption: 'Bánh Mì Tràng Tiền',
      src: '/assets/aistudio/image_2ec4e6db.png',
      alt: 'Bánh Mì Tràng Tiền in front of 35 Tràng Tiền store',
    },
    {
      id: 'banh-trang-tien',
      caption: 'Bánh Tràng Tiền',
      src: '/assets/aistudio/image_0cf7c6a9.png',
      alt: 'Bánh Chưng Tràng Tiền gifting pouch and heritage box',
    },
  ],
  portfolioLines: [
    {
      id: 'core' as BrandLineId,
      name: 'Kem Tràng Tiền (Core)',
      offerings:
        'Sticks, cones, mochi, small tubs & family tubs',
      statusLabel: 'Active · Core Revenue',
      statusTier: 'core' as const,
      detailNote: 'Primary revenue & nationwide cold-chain distribution anchor.',
    },
    {
      id: 'bakery' as BrandLineId,
      name: 'Bánh & Bánh mì Tràng Tiền',
      offerings: 'Packaged confectionery (gifting) & Vietnamese bánh mì',
      statusLabel: 'Active · Secondary',
      statusTier: 'secondary' as const,
      detailNote: 'Seasonal gifting boxes & quick-service counter pairings.',
    },
    {
      id: 'beverage' as BrandLineId,
      name: 'Chè & Tràng Tiền Coffee',
      offerings: 'Traditional sweet desserts (chè), coffee & beverages',
      statusLabel: 'Discontinued',
      statusTier: 'discontinued' as const,
      detailNote: 'Listed on site, unpurchasable.',
    },
  ] satisfies BrandPortfolioLine[],
};

export const SLIDE_3_DATA = {
  actionTitle:
    'Shrinking market share due to flagship disruption, channel gaps, and brand dilution',
  marketShare: [
    { year: '2020', value: 4.3, prevValue: 4.3, label: '4.3%', isStart: true },
    { year: '2021', value: 4.2, prevValue: 4.3, label: '4.2%' },
    { year: '2022', value: 4.1, prevValue: 4.2, label: '4.1%' },
    { year: '2023', value: 4.0, prevValue: 4.1, label: '4.0%' },
    { year: '2025', value: 3.6, prevValue: 4.0, label: '3.6%', isEnd: true },
  ],
  marketShareSource: 'Euromonitor, 2024',
  retailDisruption: {
    source: 'Tuổi Trẻ; Google Maps',
    flagshipImageSrc: '/assets/aistudio/image_34f0c4a5.png',
    flagshipImageAlt:
      'Kem Tràng Tiền farewell notice for Flagship Store 35 Tràng Tiền effective 15/09',
    flagshipCaption: '35 Tràng Tiền Flagship Closed (Sept 2026)',
    googleReviewsNote: 'Tràng Tiền opened a new location — noteworthy reviews:',
    googleReviews: [
      {
        id: 'review-1',
        src: '/assets/aistudio/image_74f2e1ed.png',
        alt: 'Google Maps review by Thuy Ngan Vo Le rating 2 stars on counter service',
        caption: 'Unattended counter & long wait (2★)',
      },
      {
        id: 'review-2',
        src: '/assets/aistudio/image_73aa4498.png',
        alt: 'Google Maps review by Trà Mee rating 1 star on staff attitude',
        caption: 'Negative staff attitude complaints (1★)',
      },
    ],
    channelTitle: 'Limited Channel Reach',
    channelCopy:
      'Heavy reliance on owned stores and traditional agents leaves the brand absent from high-growth Modern Trade (MT/CVS) channels.',
    missingChains: [
      {
        name: 'Circle K',
        src: '/assets/aistudio/image_266a057b.png',
        alt: 'Circle K convenience store logo',
      },
      {
        name: 'MINISTOP',
        src: '/assets/aistudio/image_9f4d8e78.png',
        alt: 'MINISTOP convenience store logo',
      },
      {
        name: 'Co.opmart',
        src: '/assets/aistudio/image_14d3a4cd.png',
        alt: 'Co.opmart supermarket logo',
      },
      {
        name: 'GO!',
        src: '/assets/aistudio/image_1fd48e57.png',
        alt: 'GO! hypermarket logo',
      },
    ],
  },
  brandDilution: {
    title: '3. Brand Dilution via Horizontal Extensions',
    copy: 'Stretching into bánh mì, bánh, chè, and coffee weakened its distinct ice cream equity and fragmented resources, evidenced by the quiet discontinuation of Chè and Coffee.',
  },
  keyTakeaway:
    'To reverse market share erosion, Kem Tràng Tiền must consolidate resources back into core ice cream innovation and expand into modern retail channels to overcome distribution constraints.',
};

export type CompetitiveBrandKey =
  | 'merino'
  | 'vinamilk'
  | 'walls'
  | 'cornetto'
  | 'celano'
  | 'magnum'
  | 'trangTien';

export interface CompetitiveBrandColumn {
  key: CompetitiveBrandKey;
  name: string;
  logoSrc: string;
  logoAlt: string;
  headerBg: string;
  logoScaleClass?: string;
  isOurBrand?: boolean;
}

export interface CompetitiveCriterionRow {
  id: string;
  stepNumber: string;
  criteria: string;
  values: Record<CompetitiveBrandKey, string>;
  ourGapFlag?: boolean;
  keyInsight: string;
}

export const SLIDE_4_COMPETITIVE_DATA = {
  actionTitle:
    'Heritage equity stands out, yet Kem Tràng Tiền lags on innovation, channels, and IMC',
  brands: [
    {
      key: 'merino',
      name: 'Merino',
      logoSrc: '/assets/aistudio/image_d38a44eb.png',
      logoAlt: 'Merino logo',
      headerBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.38]',
    },
    {
      key: 'vinamilk',
      name: 'Vinamilk',
      logoSrc: '/assets/aistudio/image_c5eae1d8.png',
      logoAlt: 'Vinamilk logo',
      headerBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.28]',
    },
    {
      key: 'walls',
      name: "Wall's",
      logoSrc: '/assets/aistudio/image_4b31e776.png',
      logoAlt: "Wall's logo",
      headerBg: '#F6F6F6',
      logoScaleClass: 'scale-[1.08] mix-blend-multiply',
    },
    {
      key: 'cornetto',
      name: 'Cornetto',
      logoSrc: '/assets/aistudio/image_3e9447b0.png',
      logoAlt: 'Cornetto logo',
      headerBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.08]',
    },
    {
      key: 'celano',
      name: 'Celano',
      logoSrc: '/assets/aistudio/image_8a7b4125.png',
      logoAlt: 'Celano logo',
      headerBg: '#005A59',
      logoScaleClass: 'scale-[1.24]',
    },
    {
      key: 'magnum',
      name: 'Magnum',
      logoSrc: '/assets/aistudio/image_5f31401b.png',
      logoAlt: 'Magnum logo',
      headerBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.06]',
    },
    {
      key: 'trangTien',
      name: 'Kem Tràng Tiền',
      logoSrc: '/assets/aistudio/logo-white_d688393c.png',
      logoAlt: 'Kem Tràng Tiền Since 1958 logo',
      headerBg: '#3C7424',
      logoScaleClass: 'scale-[1.08]',
      isOurBrand: true,
    },
  ] satisfies CompetitiveBrandColumn[],
  rows: [
    {
      id: 'core-role',
      stepNumber: '01',
      criteria: 'Core Role',
      values: {
        merino: 'Impulse',
        vinamilk: 'Take-home & Impulse',
        walls: 'Impulse & Take-home',
        cornetto: 'Impulse (Cones)',
        celano: 'Impulse',
        magnum: 'Impulse',
        trangTien: 'Impulse (Heritage)',
      },
      keyInsight:
        'Competitors anchor in Impulse (with Vinamilk & Wall’s bridging Take-Home), whereas Kem Tràng Tiền leans on Heritage Impulse without scaling Take-Home.',
    },
    {
      id: 'usp-innovation',
      stepNumber: '02',
      criteria: 'USP & Innovation',
      values: {
        merino: 'Mass fun; trend-driven flavors',
        vinamilk: 'Value-for-money; new "Gelato" line',
        walls: 'Global family brand; broad range',
        cornetto: 'Cone specialist; modern twists',
        celano: 'Pioneering trendy flavors',
        magnum: 'Luxury Belgian chocolate',
        trangTien: 'Pure Hanoi heritage; low innovation',
      },
      ourGapFlag: true,
      keyInsight:
        'Rivals win on trendy flavors, gelato lines, or luxury chocolate, leaving Kem Tràng Tiền isolated in pure Hanoi heritage with low innovation.',
    },
    {
      id: 'target-segment',
      stepNumber: '03',
      criteria: 'Target Segment',
      values: {
        merino: 'Kids & teens (Under 18)',
        vinamilk: 'Mass-market & families',
        walls: 'Families with young kids',
        cornetto: 'Urban youth (18–25)',
        celano: 'Urban youth (18–25)',
        magnum: 'Affluent urban youth',
        trangTien: 'Tourists & nostalgia',
      },
      keyInsight:
        'Competitors own high-frequency youth, kids, and families, while Kem Tràng Tiền remains concentrated among tourists and nostalgic buyers.',
    },
    {
      id: 'price',
      stepNumber: '04',
      criteria: 'Price (VND)',
      values: {
        merino: '8k–15k',
        vinamilk: 'Impulse: 10k–40k\nTub: 50k–85k',
        walls: '14k–35k',
        cornetto: '18k–25k',
        celano: '16k–40k',
        magnum: '40k–55k',
        trangTien: 'Impulse: 12k–30k\nTub: 18k–50k',
      },
      keyInsight:
        'Priced at 12k–30k (Impulse) and 18k–50k (Tub), Kem Tràng Tiền sits in the mid-mass band—leaving headroom to trade up into cultural affordable-premium.',
    },
    {
      id: 'channels',
      stepNumber: '05',
      criteria: 'Channels',
      values: {
        merino: 'Wide GT, MT & CVS',
        vinamilk: 'Wide GT, MT, CVS + own stores',
        walls: 'Mainly MT & CVS',
        cornetto: 'Mainly MT & CVS',
        celano: 'Mainly MT & CVS',
        magnum: 'Mainly MT & CVS',
        trangTien: 'Branded stores & traditional agents',
      },
      ourGapFlag: true,
      keyInsight:
        'Rivals dominate everyday Modern Trade (MT) and CVS access, while Kem Tràng Tiền stays confined to owned stores and traditional agents.',
    },
    {
      id: 'promotion',
      stepNumber: '06',
      criteria: 'Promotion',
      values: {
        merino: 'School BTL, playful TVCs, social',
        vinamilk: '"Gelato" launch branding',
        walls: 'Low recent activity',
        cornetto: 'Low recent activity; equity-led',
        celano: 'Digital-first, KOLs, trendy',
        magnum: 'Luxury fashion/art PR',
        trangTien: 'Organic heritage only; no modern IMC',
      },
      ourGapFlag: true,
      keyInsight:
        'Youth brands invest in KOLs, social-first campaigns, and BTL/PR, whereas Kem Tràng Tiền relies solely on organic heritage with no modern IMC.',
    },
  ] satisfies CompetitiveCriterionRow[],
};

export interface PositioningBrandPin {
  key: CompetitiveBrandKey;
  displayName: string;
  priceLabel: string;
  subNote?: string;
  xPercent: number;
  yPercent: number;
  logoSrc: string;
  logoAlt: string;
  plateBg: string;
  logoScaleClass?: string;
  roleDetail: string;
  isOurBrand?: boolean;
}

export const SLIDE_5_POSITIONING_DATA = {
  actionTitle:
    'Kem Tràng Tiền can unlock the uncontested Cultural Premium Indulgence whitespace',
  axes: {
    topTitle: 'PREMIUM PRICE',
    topSub: '(Impulse: 30k – 55k+ VND)',
    bottomTitle: 'MASS / VALUE PRICE',
    bottomSub: '(Impulse: 8k – 20k VND)',
    leftLabel: 'LOCAL HERITAGE & CULTURAL AUTHENTICITY',
    rightLabel: 'WESTERN / TREND-DRIVEN MODERN',
  },
  whitespace: {
    kicker: 'STRATEGIC WHITE SPACE',
    title: 'Cultural Premium Indulgence',
    target: '(Target: 22k–35k Impulse / 55k–75k Tub via MT & CVS)',
  },
  footnote: '*Vinamilk includes new "Gelato" line & Take-home Tub (50k–85k)',
  brands: [
    {
      key: 'magnum',
      displayName: 'Magnum',
      priceLabel: '(40k–55k)',
      xPercent: 83,
      yPercent: 18,
      logoSrc: '/assets/aistudio/image_5f31401b.png',
      logoAlt: 'Magnum logo',
      plateBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.06]',
      roleDetail: 'Luxury Belgian chocolate · Affluent urban youth · MT & CVS',
    },
    {
      key: 'celano',
      displayName: 'Celano',
      priceLabel: '(16k–40k)',
      xPercent: 72,
      yPercent: 35,
      logoSrc: '/assets/aistudio/image_8a7b4125.png',
      logoAlt: 'Celano logo',
      plateBg: '#005A59',
      logoScaleClass: 'scale-[1.24]',
      roleDetail: 'Pioneering trendy flavors · Urban youth (18–25) · MT & CVS',
    },
    {
      key: 'cornetto',
      displayName: 'Cornetto',
      priceLabel: '(18k–25k)',
      xPercent: 74,
      yPercent: 56,
      logoSrc: '/assets/aistudio/image_3e9447b0.png',
      logoAlt: 'Cornetto logo',
      plateBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.08]',
      roleDetail: 'Cone specialist; modern twists · Urban youth (18–25) · MT & CVS',
    },
    {
      key: 'vinamilk',
      displayName: 'Vinamilk*',
      priceLabel: '(10k–40k)',
      xPercent: 59,
      yPercent: 71,
      logoSrc: '/assets/aistudio/image_c5eae1d8.png',
      logoAlt: 'Vinamilk logo',
      plateBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.28]',
      roleDetail: 'Value-for-money & new Gelato line · Wide GT, MT, CVS + own stores',
    },
    {
      key: 'walls',
      displayName: "Wall's",
      priceLabel: '(14k–35k)',
      xPercent: 88,
      yPercent: 71,
      logoSrc: '/assets/aistudio/image_4b31e776.png',
      logoAlt: "Wall's logo",
      plateBg: '#F6F6F6',
      logoScaleClass: 'scale-[1.08] mix-blend-multiply',
      roleDetail: 'Global family brand; broad range · Families with kids · MT & CVS',
    },
    {
      key: 'merino',
      displayName: 'Merino',
      priceLabel: '(8k–15k)',
      xPercent: 77,
      yPercent: 88,
      logoSrc: '/assets/aistudio/image_d38a44eb.png',
      logoAlt: 'Merino logo',
      plateBg: '#FFFFFF',
      logoScaleClass: 'scale-[1.38]',
      roleDetail: 'Mass fun; trend-driven flavors · Kids & teens (<18) · Wide GT/MT/CVS',
    },
    {
      key: 'trangTien',
      displayName: 'Kem Tràng Tiền',
      priceLabel: 'Current: 12k–30k',
      subNote: 'Narrow channels',
      xPercent: 25,
      yPercent: 78,
      logoSrc: '/assets/aistudio/logo-white_d688393c.png',
      logoAlt: 'Kem Tràng Tiền Since 1958 logo',
      plateBg: '#3C7424',
      logoScaleClass: 'scale-[1.06]',
      roleDetail: 'Pure Hanoi heritage; low innovation · Owned stores & traditional agents',
      isOurBrand: true,
    },
  ] satisfies PositioningBrandPin[],
  keyTakeaway:
    'Instead of competing with Western-styled brands, Kem Tràng Tiền should capture the Premium Heritage whitespace and enter MT/CVS to become an everyday premium indulgence.',
};

export interface SwotItem {
  title: string;
  description: string;
}

export interface SwotQuadrant {
  id: 'strengths' | 'weaknesses' | 'opportunities' | 'threats';
  letter: 'S' | 'W' | 'O' | 'T';
  label: string;
  axisTag: string;
  surfaceBg: string;
  headerBorder: string;
  accentColor: string;
  items: SwotItem[];
}

export const SLIDE_6_SWOT_DATA = {
  actionTitle:
    'Weaponize 1958 heritage equity and fix product innovation to capture modern impulse growth',
  quadrants: [
    {
      id: 'strengths',
      letter: 'S',
      label: 'STRENGTHS',
      axisTag: 'Internal Core',
      surfaceBg: '#F7F3EE',
      headerBorder: '#3C7424',
      accentColor: '#3C7424',
      items: [
        {
          title: 'Unrivaled 1958 Heritage',
          description:
            'Iconic Hanoi culinary symbol with deep multi-generational trust.',
        },
        {
          title: 'Modernized Visual Base',
          description:
            '2020 refresh (“Hương vị vượt thời gian”) sets a modern aesthetic base.',
        },
        {
          title: 'High Organic Equity',
          description:
            'Strong baseline recognition among both locals and visitors.',
        },
      ],
    },
    {
      id: 'weaknesses',
      letter: 'W',
      label: 'WEAKNESSES',
      axisTag: 'Internal Gaps',
      surfaceBg: '#FBF5F2',
      headerBorder: '#B4432C',
      accentColor: '#B4432C',
      items: [
        {
          title: 'Static Product Craft',
          description:
            'Basic textures and low innovation trap the brand as a "try-it-once" novelty.',
        },
        {
          title: 'MT/CVS Channel Absence',
          description:
            'Traditional agents & downsized flagship eroded share (4.3% → 3.6%).',
        },
        {
          title: 'Brand Dilution',
          description:
            'Non-core extensions (bánh, bánh mì; failed chè/coffee) fragmented resources.',
        },
        {
          title: 'Weak Modern IMC',
          description:
            'Minimal digital storytelling compared to agile FMCG competitors.',
        },
      ],
    },
    {
      id: 'opportunities',
      letter: 'O',
      label: 'OPPORTUNITIES',
      axisTag: 'Market Tailwinds',
      surfaceBg: '#F2F7EE',
      headerBorder: '#5E9C4F',
      accentColor: '#3C7424',
      items: [
        {
          title: 'Gourmet & Guilt-Free Shift',
          description:
            'Rising WTP for real ingredients, rich textures (87% sensory), and lower sugar (10.2% APAC CAGR).',
        },
        {
          title: 'MT/CVS & Take-Home Growth',
          description:
            'Rapid modern retail expansion unlocks everyday local consumption.',
        },
        {
          title: 'Social-Driven Trial',
          description:
            '80% social discovery fuels buzz via photogenic, modern heritage execution.',
        },
      ],
    },
    {
      id: 'threats',
      letter: 'T',
      label: 'THREATS',
      axisTag: 'External Pressures',
      surfaceBg: '#F5EFE4',
      headerBorder: '#8A5A1E',
      accentColor: '#8A5A1E',
      items: [
        {
          title: 'Aggressive FMCG Rivals',
          description:
            'Merino, Celano, Vinamilk & Magnum dominate MT/CVS shelves and digital mindshare.',
        },
        {
          title: 'QSR & Craft Disruption',
          description:
            'Soft-serve chains (Mixue) and artisanal gelato encroach on impulse occasions.',
        },
        {
          title: 'Moderating Category Growth',
          description:
            'Slower pace (7.39% vs. 11.15% CAGR) intensifies competition for spend.',
        },
      ],
    },
  ] satisfies SwotQuadrant[],
  keyTakeaway:
    'Tràng Tiền must weaponize its heritage equity and tackle the lack of product innovation to capture modern impulse trends → Strategic Direction: Repositioning + Product Development',
};

export interface HeroFlavorCard {
  id: 'com' | 'nep-cam' | 'bo' | 'xoai';
  shortTitle: string;
  region: string;
  name: string;
  bannerBg: string;
  scoopSrc: string;
  scoopAlt: string;
}

export interface UnifiedPortfolioRow {
  format: string;
  viLabel: string;
  price: string;
  channelType: 'on-premise' | 'modern-retail';
  channelLabel: string;
}

export interface SlideBenefitItem {
  title: string;
  description: string;
}

export interface SlideRtbItem {
  number: string;
  title: string;
  speakerNote: string;
}

export const SLIDE_7_DATA = {
  actionTitle: 'PRODUCT CONCEPT, CONSUMER VALUE & RTBs',
  headerLogoSrc: '/assets/aistudio/logo_nh__v__non_s_ng_tr_ng_8aa76583.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958 · Dòng sản phẩm Nhã Vị Non Sông',
  bgPatternSrc: '/assets/aistudio/image.png_64353272_58149a8b.jpg',
  coverCardLogoSrc:
    '/assets/aistudio/logo_nh__v__non_s_ng_gold-Picsart-AiImageEnhancer_f4a227fe.png',
  coverCardLogoAlt: 'Kem Tràng Tiền Since 1958 · Dòng sản phẩm Nhã Vị Non Sông',
  section1Title: '1. Concept Definition',
  section1Tag: 'Heritage Premium-Mass',
  conceptDefinition:
    'A heritage premium-mass line defending and elevating Kem Tràng Tiền’s core ice cream—uniting nearly 70 years of 1958 craft with denser, creamier, reduced-sugar recipes and authentic produce across Vietnam’s three regions.',
  rtbSectionTitle: '2. Reasons to Believe (RTBs)',
  rtbs: [
    {
      number: '01',
      title: 'Nearly 70 Years of Ice Cream Mastery (Since 1958)',
      speakerNote:
        'Built directly on Tràng Tiền’s heirloom techniques since 1958 and proven best-selling Kem Cốm equity.',
    },
    {
      number: '02',
      title: 'Tangible, Verifiable Regional Ingredients & Reduced-Sugar Formulation',
      speakerNote:
        'Visible, chewable specialty produce from North to South (Cốm Làng Vòng, Nếp Cẩm Điện Biên, Bơ Đắk Lắk, Xoài Cát Hòa Lộc).',
    },
    {
      number: '03',
      title: 'Evolved Heritage Packaging & Visual Identity',
      speakerNote:
        'Anchored on the 2020 identity refresh (“Hương vị vượt thời gian”—heritage green arches, Kraft-inspired textures, and vintage typography), modernized with regional specialty illustrations for Nhã Vị Non Sông.',
    },
  ] satisfies SlideRtbItem[],
  benefitsSectionTitle: '3. Consumer Benefits & Future Desire',
  benefitsSectionTag: 'Why Consumers Choose & Repeat',
  functionalBenefits: [
    {
      title: 'Multi-Sensory Craft',
      description:
        'Dense, creamy base with real chew & fruit chunks (Cốm, Nếp Cẩm, Bơ, Xoài)—zero iciness.',
    },
    {
      title: 'Guilt-Free Indulgence',
      description:
        'Reduced-sugar (ít ngọt) recipe letting natural Vietnamese produce sweetness shine.',
    },
    {
      title: 'On-Site & Nationwide Access',
      description:
        'Fresh cones & tea at Tràng Tiền stores; sticks & 450g tubs at WinMart/WinMart+.',
    },
  ] satisfies SlideBenefitItem[],
  emotionalBenefits: [
    {
      title: 'Modern National Pride',
      description:
        'Elevates authentic Vietnamese specialties alongside global ice cream icons.',
    },
    {
      title: 'Repeatable Shared Joy',
      description:
        'Photogenic, story-rich ritual made for friend hangouts and family take-home sharing.',
    },
  ] satisfies SlideBenefitItem[],
  flavors: [
    {
      id: 'com',
      shortTitle: 'CỐM LÀNG VÒNG',
      region: 'Hanoi – Northern Heritage',
      name: 'Kem Cốm Làng Vòng',
      bannerBg: '#6E9435',
      scoopSrc: '/assets/aistudio/C_m_L_ng_V_ng_Scoop_351b2a76_16da430e.png',
      scoopAlt:
        'Kem Cốm Làng Vòng ice cream scoop topped with real green rice flakes on wooden spoon',
    },
    {
      id: 'nep-cam',
      shortTitle: 'DỪA NẾP CẨM ĐIỆN BIÊN',
      region: 'Northwest Heritage',
      name: 'Kem Dừa Nếp Cẩm Điện Biên',
      bannerBg: '#4C2A4F',
      scoopSrc: '/assets/aistudio/D_a_n_p_c_m__i_n_Bi_n_783202ff_bc91d93a.png',
      scoopAlt:
        'Kem Dừa Nếp Cẩm Điện Biên coconut ice cream scoop layered with black sticky rice on wooden spoon',
    },
    {
      id: 'bo',
      shortTitle: 'BƠ ĐẮK LẮK',
      region: 'Central Highlands Specialty',
      name: 'Kem Bơ Đắk Lắk',
      bannerBg: '#4D6132',
      scoopSrc: '/assets/aistudio/B____k_L_k_Scoop_722b1cd7_1dc87b65.png',
      scoopAlt:
        'Kem Bơ Đắk Lắk avocado coconut ice cream scoop with real avocado pieces on wooden spoon',
    },
    {
      id: 'xoai',
      shortTitle: 'XOÀI CÁT HÒA LỘC',
      region: 'Mekong Delta Specialty',
      name: 'Kem Xoài Cát Hòa Lộc',
      bannerBg: '#C98C1D',
      scoopSrc: '/assets/aistudio/Xo_i_C_t_H_a_L_c_Scoop_71455d64_b3659dcf.png',
      scoopAlt:
        'Kem Xoài Cát Hòa Lộc mango milk ice cream scoop studded with mango bites on wooden spoon',
    },
  ] satisfies HeroFlavorCard[],
};

export interface Slide8PackagingCard {
  id: 'cups' | 'sticks' | 'family-box';
  bannerTitle: string;
  bannerBg: string;
  channelTag: string;
  formatName: string;
  imageSrc: string;
  imageAlt: string;
}

export const SLIDE_8_DATA = {
  actionTitle: 'PORTFOLIO ARCHITECTURE, PRICING & PACKAGING',
  headerLogoSrc: '/assets/aistudio/logo_nh__v__non_s_ng_tr_ng_8aa76583.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958 · Dòng sản phẩm Nhã Vị Non Sông',
  bgPatternSrc: '/assets/aistudio/image.png_64353272_58149a8b.jpg',
  portfolioSectionTitle: '1. Multi-Format Portfolio, Pricing & Distribution',
  priceRangeTag: '20,000 – 60,000 VND',
  winMartLogoSrc: '/assets/aistudio/winmart_logo_cropped_bf839d57.jpg',
  winMartPlusLogoSrc: '/assets/aistudio/winmart__logo_cropped_d7b12838.jpg',
  unifiedRows: [
    {
      format: 'Artisanal Fresh Cone',
      viLabel: 'Kem tươi ốc quế',
      price: '30,000',
      channelType: 'on-premise',
      channelLabel: 'Branded On-Premise Stores',
    },
    {
      format: 'Signature Heritage Cup',
      viLabel: 'Kem đặc sản',
      price: '35,000',
      channelType: 'on-premise',
      channelLabel: 'Branded On-Premise Stores',
    },
    {
      format: 'Trà Lá Nếp Kem Cốm Làng Vòng',
      viLabel: '',
      price: 'M: 40,000 | L: 45,000',
      channelType: 'on-premise',
      channelLabel: 'Branded On-Premise Stores',
    },
    {
      format: 'Trà Matcha Kem Dừa Nếp Cẩm Điện Biên',
      viLabel: '',
      price: 'M: 40,000 | L: 45,000',
      channelType: 'on-premise',
      channelLabel: 'Branded On-Premise Stores',
    },
    {
      format: 'Heritage Stick',
      viLabel: 'Kem que',
      price: '20,000',
      channelType: 'modern-retail',
      channelLabel: '(+ Branded Stores)',
    },
    {
      format: 'Mini Single-Serve Tub (95g)',
      viLabel: 'Kem hộp nhỏ',
      price: '22,000',
      channelType: 'modern-retail',
      channelLabel: '(+ Branded Stores)',
    },
    {
      format: 'Large Take-Home Box (450g)',
      viLabel: 'Kem hộp lớn',
      price: '60,000',
      channelType: 'modern-retail',
      channelLabel: '(+ Branded Stores)',
    },
  ] satisfies UnifiedPortfolioRow[],
  packagingSectionTitle: '2. Packaging',
  packagingCards: [
    {
      id: 'cups',
      bannerTitle: 'SINGLE-SERVE & MINI CUPS',
      bannerBg: '#3C7424',
      channelTag: 'ON-PREMISE & WINMART / WINMART+',
      formatName: 'Signature Cup & Mini Tub (95g)',
      imageSrc: '/assets/aistudio/image_e1986049.png',
      imageAlt:
        'Nhã Vị Non Sông 4 regional flavor cups featuring emerald green arch and lotus art',
    },
    {
      id: 'sticks',
      bannerTitle: 'HERITAGE STICKS',
      bannerBg: '#4D6132',
      channelTag: 'WINMART / WINMART+ & STORES',
      formatName: 'Kem Que Nhã Vị Non Sông (4-Flavor Boxed)',
      imageSrc: '/assets/aistudio/image_080e8327.png',
      imageAlt:
        'Nhã Vị Non Sông 4 boxed stick ice cream bars showing real fruit and grain fillings',
    },
    {
      id: 'family-box',
      bannerTitle: '450G FAMILY BOX',
      bannerBg: '#8A5A1E',
      channelTag: 'WINMART TAKE-HOME & GIFTING',
      formatName: 'Large Take-Home Tub (450g)',
      imageSrc: '/assets/aistudio/image_057330ce.png',
      imageAlt:
        'Nhã Vị Non Sông 450g Xoài Cát Hòa Lộc family take-home tub with mango scoops and lotus flower',
    },
  ] satisfies Slide8PackagingCard[],
  smartObjectives: {
    sectionTitle: '2. Campaign SMART Objectives (12 Months)',
    badgeTag: 'Whole-Campaign Goals',
    marketingTitle: 'Marketing Objective',
    marketingKpis: [
      {
        metric: '+0.1%',
        label: 'Market Share Gain',
        detail: 'Grow Kem Tràng Tiền category share over 12 months.',
      },
      {
        metric: '500,000+',
        label: 'First-Time Buyers',
        detail: 'Recruit Heritage Sweet-Lovers (aged 18–35).',
      },
      {
        metric: '1.5M+',
        label: 'Units Sold',
        detail: 'Across Kem Tràng Tiền stores & WinMart / WinMart+.',
      },
      {
        metric: '≥45%',
        label: 'Trial-to-Purchase',
        detail: 'Conversion rate from in-store sampling activations.',
      },
      {
        metric: '≥35%',
        label: 'Repeat Purchase',
        detail: 'Sustained buyer retention within 12 months.',
      },
      {
        metric: '≥30%',
        label: '450g Family Tub Mix',
        detail: 'Contribution to total WinMart / WinMart+ volume.',
      },
    ],
    communicationTitle: 'Communication Objective',
    communicationKpis: [
      {
        metric: '≥40%',
        label: 'Aided Awareness (18–35)',
        detail:
          'Recognized as an authentic, lightly sweet & smooth Vietnamese heritage ice cream line.',
      },
      {
        metric: '50M+',
        label: 'Total Impressions',
        detail: 'Reach generated across digital and DOOH channels in 12 months.',
      },
      {
        metric: '18M+',
        label: 'Campaign Views',
        detail: 'Video views across hero films, creators & seasonal moments.',
      },
      {
        metric: '+20%',
        label: 'Brand Modernity Lift',
        detail:
          'Strengthen “Nét Xưa trong vị mới” across daily cravings, holidays & family sharing.',
      },
    ],
  },
  keyTakeaway:
    'Innovating by transforming the heritage and become an everyday ritual',
};

export interface StpMatrixQuadrant {
  id: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  badge?: string;
  title: string;
  demographics: string;
  quote: string;
  isTarget?: boolean;
}

export interface StpMetricItem {
  value: string;
  description: string;
  source: string;
}

export interface StpRationaleItem {
  title: string;
  summary: string;
  fullNote: string;
}

export const SLIDE_9_DATA = {
  actionTitlePrefix: 'SEGMENTATION & TARGETING:',
  actionTitleBody:
    'Capturing Vietnam’s Heritage Sweet-Lovers as both active dessert consumers and household purchase initiators',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  bgImageSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  axes: {
    yHigh: 'High cultural & heritage appreciation',
    yLow: 'Low cultural & heritage appreciation',
    xLow: 'Basic / impulse standards',
    xHigh: 'Refined / ingredient-driven standards',
  },
  quadrants: [
    {
      id: 'checklist-sightseers',
      position: 'top-left',
      title: 'THE CHECKLIST SIGHTSEERS',
      demographics: '22–38 · Occasional visitors & day-trippers',
      quote:
        '“I just try it once to see what it’s like since I’ve heard of its name for so long.”',
    },
    {
      id: 'heritage-sweet-lovers',
      position: 'top-right',
      badge: '★ TARGET SEGMENT',
      title: 'THE HERITAGE SWEET-LOVERS',
      demographics: '18–35 · Urban sweet-lovers & family initiators',
      quote:
        '“I love ice cream and feel proud of Vietnamese flavors, so I want smooth, reduced-sugar craft with real regional toppings at nearby stores.”',
      isTarget: true,
    },
    {
      id: 'casual-passersby',
      position: 'bottom-left',
      title: 'THE CASUAL PASSERSBY',
      demographics: '13–22+ · Commuters & students',
      quote:
        '“I just grab any cheap cold treat (~12k) to cool down on the go.”',
    },
    {
      id: 'western-trend-chasers',
      position: 'bottom-right',
      title: 'THE WESTERN TREND-CHASERS',
      demographics: '18–25 · Gen Z cafe-hoppers',
      quote:
        '“I chase viral, aesthetic Western desserts and gelato regardless of local heritage.”',
    },
  ] satisfies StpMatrixQuadrant[],
  targetSegment: {
    sectionLabel: 'TARGET SEGMENT',
    title: 'The Heritage Sweet-Lovers',
    subtitle: '(Urban Young Adults & Sweet Enthusiasts, Aged 18–35)',
  },
  metricsSectionLabel: 'KEY BEHAVIORAL METRICS',
  behavioralMetrics: [
    {
      value: '87%',
      description:
        'Prioritize sensory richness (creaminess, texture, real ingredients)',
      source: 'Mondelēz, 2024',
    },
    {
      value: '80%',
      description: 'Discover new desserts & flavors via social media',
      source: 'Mondelēz, 2024',
    },
    {
      value: '91%',
      description: 'Agree snacks evoke childhood home & nostalgic memories',
      source: 'Mondelēz, 2025',
    },
    {
      value: '70%',
      description: 'Feel no meal is complete without a sweet treat',
      source: 'Mondelēz, 2025',
    },
    {
      value: '81%',
      description: 'Prioritize nearby store proximity for everyday convenience',
      source: 'Q&Me, 2026',
    },
  ] satisfies StpMetricItem[],
  rationaleSectionLabel: 'STRATEGIC RATIONALE',
  strategicRationales: [
    {
      title: 'High Category Consumption',
      summary:
        'Young adults (18–35) eagerly adopt elevated Vietnamese flavors.',
      fullNote:
        'Young adults (18–35) are the most active sweet and ice cream consumers—eager to embrace Vietnamese flavors when elevated to modern sensory standards.',
    },
    {
      title: 'Dual Household Role (User + Initiator)',
      summary:
        'Buy impulse treats & bring 450g family boxes home from WinMart/WM+.',
      fullNote:
        'Drive personal impulse and social purchases while acting as household initiators who suggest desserts and bring 450g family boxes home from WinMart/WinMart+.',
    },
    {
      title: 'Cultural Pride Momentum',
      summary:
        'Taps youth “trendy nostalgia” to unlock nationwide scalability.',
      fullNote:
        'Taps into rising youth pride in Vietnamese identity (“trendy nostalgia”), unlocking nationwide scalability for Nhã Vị Non Sông.',
    },
  ] satisfies StpRationaleItem[],
  sourcesLine: 'Sources: Mondelēz (2024); Mondelēz (2025); Q&Me (2026).',
};

export interface PersonaBulletItem {
  lead: string;
  body: string;
  fullNote: string;
}

export interface PersonaPillarCard {
  id: 'who-they-are' | 'their-tendencies' | 'what-they-think' | 'what-they-do';
  column: 'left' | 'right';
  ribbonTitle: string;
  bullets: PersonaBulletItem[];
}

export const SLIDE_10_DATA = {
  actionTitlePrefix: 'TARGET PERSONA:',
  actionTitleBody: 'Urban Heritage Sweet-Lovers',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  bgImageSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  personaHero: {
    kickerTop: 'Urban',
    scriptMiddle: 'Heritage',
    boldBottom: 'SWEET-LOVERS',
    profileName: 'Minh Anh (25) — Urban Young Professional',
    profileRole: 'Sweet-Lover & Household Dessert Initiator',
    portraitSrc: '/assets/aistudio/Firefly_4609a845.png',
    portraitAlt:
      'Minh Anh (25) wearing pale sage embroidered áo dài holding a cream-yellow heritage ice cream stick',
  },
  pillars: [
    {
      id: 'who-they-are',
      column: 'left',
      ribbonTitle: '1. WHO THEY ARE',
      bullets: [
        {
          lead: '18–35 (Minh Anh, 25):',
          body: 'Lives in urban hubs (HN, HCMC, Da Nang, Can Tho) with family.',
          fullNote:
            'Aged 18–35 (Minh Anh, 25); young professional living in major Vietnamese urban centers (Hanoi, HCMC, Da Nang, Can Tho, etc.) with her parents and younger sibling.',
        },
        {
          lead: 'Financially independent:',
          body: 'Comfortable budget for daily treats, cafe runs & weekend hangouts.',
          fullNote:
            'Financially independent with comfortable spending power for everyday treats, cafe runs, and weekend hangouts.',
        },
        {
          lead: 'Modern cultural pride:',
          body: 'Loves Vietnamese heritage presented in a fresh, modern way.',
          fullNote:
            'Active sweet-lover who naturally connects with modern Vietnamese cultural pride, enjoying local heritage when presented in a fresh, contemporary way.',
        },
      ],
    },
    {
      id: 'their-tendencies',
      column: 'left',
      ribbonTitle: '2. WHAT THEY LIKE',
      bullets: [
        {
          lead: 'Lightly sweet balance:',
          body: 'Satisfying treats without feeling heavy or sugary (ngấy).',
          fullNote:
            'Prefers balanced, lightly sweet desserts that satisfy a craving without feeling heavy or overly sugary (ngấy).',
        },
        {
          lead: 'Genuine craft quality:',
          body: 'Pays more for natural taste over artificial blends.',
          fullNote:
            'Cares about genuine quality—willing to pay a bit more for treats that taste natural and well-made rather than overly artificial.',
        },
        {
          lead: 'Social-first discovery:',
          body: 'Spots trending flavors via TikTok, Reels & friends.',
          fullNote:
            'Discovers new desserts, trending flavors, and hangout spots primarily through TikTok, Instagram Reels, and friend recommendations.',
        },
        {
          lead: 'Everyday convenience:',
          body: 'Easy grab-and-go at local supermarkets or CVS on commutes.',
          fullNote:
            'Prioritizes everyday convenience—favoring treats she can easily pick up at neighborhood supermarkets or convenience stores on her commute home.',
        },
      ],
    },
    {
      id: 'what-they-think',
      column: 'right',
      ribbonTitle: '3. WHAT THEY THINK',
      bullets: [
        {
          lead: 'Local flavor love:',
          body: 'Adores classics (cốm, coconut, fruit) elevated to modern standards.',
          fullNote:
            'Has a soft spot for familiar Vietnamese flavors (cốm, coconut, tropical fruits) and loves seeing local culinary traditions elevated to rival modern dessert brands.',
        },
        {
          lead: 'Perception gap:',
          body: 'Respects the icon, yet sees old recipes as too sweet, icy & rare—a souvenir, not a daily go-to.',
          fullNote:
            'Respects Kem Tràng Tiền as an iconic heritage name, yet feels its traditional recipes are too sweet and icy and inconvenient to find—making it feel like an occasional souvenir rather than an everyday go-to.',
        },
      ],
    },
    {
      id: 'what-they-do',
      column: 'right',
      ribbonTitle: '4. WHAT THEY USUALLY DO',
      bullets: [
        {
          lead: 'Regular treat rituals:',
          body: 'Enjoys ice cream after work, meals, walks & meetups.',
          fullNote:
            'Treats herself to ice cream after work, post-meal, or during casual evening walks and weekend friend meetups.',
        },
        {
          lead: 'Frequent WinMart / WM+:',
          body: 'Shops nearby stores weekly for quick groceries & snacks.',
          fullNote:
            'Drops by nearby WinMart / WinMart+ multiple times a week for quick groceries and snacks.',
        },
        {
          lead: 'Household initiator:',
          body: 'Suggests after-dinner treats & brings family tubs home.',
          fullNote:
            'Acts as the household dessert initiator—suggesting after-dinner treats and bringing family-sized tubs home to share with her family.',
        },
      ],
    },
  ] satisfies PersonaPillarCard[],
  consumerInsight: {
    ribbonTitle: 'CONSUMER INSIGHT',
    quote:
      '“I have a soft spot for familiar Vietnamese flavors and love a good sweet treat, yet overly sweet, icy texture and hard-to-find stores keep Kem Tràng Tiền stuck as an occasional dessert. Give me authentic regional flavors that actually taste smooth and lightly sweet right at the store down the street, so I can grab them anytime or bring a box home for my family.”',
  },
};

export interface ParityDiffSentenceItem {
  title: string;
  sentence: string;
}

export interface RichTextSegment {
  text: string;
  highlight?: boolean;
}

export interface BrandMantraPillar {
  word: string;
  role: string;
  description: string;
}

export const SLIDE_11_DATA = {
  actionTitlePrefix: 'BRAND POSITIONING,',
  actionTitleBody: 'Mantra & Value Proposition',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  bgImageSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  partA: {
    sectionLabel: 'PART A · MASTER BRAND — KEM TRÀNG TIỀN',
    flipCard: {
      frontRibbonTitle: '1. POINTS-OF-PARITY vs. POINTS-OF-DIFFERENCE',
      frontCue: 'Click card to flip to Positioning Statement',
      popTitle: 'POINTS-OF-PARITY (POPs)',
      podTitle: 'POINTS-OF-DIFFERENCE (PODs)',
      popItems: [
        {
          title: 'Nationwide Retail Reach',
          sentence:
            'Competes across WinMart / WinMart+ and Modern Trade freezers nationwide.',
        },
        {
          title: 'Full-Occasion Formats',
          sentence:
            'Offers sticks, cups, cones, and 450g tubs for solo and family occasions.',
        },
        {
          title: 'Accessible Price Ladder',
          sentence:
            'Priced approachably at 12k–60k VND for frequent everyday treats.',
        },
      ] satisfies ParityDiffSentenceItem[],
      podItems: [
        {
          title: 'Nearly 70 Years of Craftsmanship (Since 1958)',
          sentence:
            'Living Hanoi heritage crafted since 1958 that newer brands cannot imitate.',
        },
        {
          title: 'Real Vietnamese Ingredients',
          sentence:
            'Made with genuine regional produce and real texture over synthetic flavors.',
        },
        {
          title: 'Comforting Cultural Connection (“Hương vị vượt thời gian”)',
          sentence:
            'Turns generational nostalgia into modern Vietnamese taste pride.',
        },
      ] satisfies ParityDiffSentenceItem[],
      backRibbonTitle: '2. MASTER BRAND POSITIONING STATEMENT',
      backCue: 'Click card to return to POPs & PODs',
      positioningSegments: [
        { text: 'For ' },
        {
          text: 'The Heritage Sweet-Lovers (aged 18–35) and their families',
          highlight: true,
        },
        {
          text: ' who cherish familiar local flavors and everyday shared treats, ',
        },
        { text: 'Kem Tràng Tiền', highlight: true },
        { text: ' is the ' },
        {
          text: 'iconic Vietnamese heritage ice cream brand',
          highlight: true,
        },
        { text: ' that delivers ' },
        {
          text: 'timeless, genuine indulgence infused with comforting cultural familiarity (“Hương vị vượt thời gian”)',
          highlight: true,
        },
        { text: ', because it unites ' },
        {
          text: 'nearly 70 years of 1958 craftsmanship',
          highlight: true,
        },
        { text: ' with ' },
        {
          text: 'real, natural Vietnamese ingredients',
          highlight: true,
        },
        {
          text: ' across a full-occasion portfolio (12k–60k VND) made effortlessly accessible through ',
        },
        {
          text: 'WinMart / WinMart+ and 410+ branded stores nationwide.',
          highlight: true,
        },
      ] satisfies RichTextSegment[],
    },
    mantra: {
      ribbonTitle: '3. MASTER BRAND MANTRA',
      pillars: [
        {
          word: 'AUTHENTIC',
          role: 'Emotional Modifier',
          description:
            'Verifiable 1958 roots and real Vietnamese produce—genuine taste over artificial flavors.',
        },
        {
          word: 'HERITAGE',
          role: 'Descriptive Modifier',
          description:
            'Nearly 70 years as Vietnam’s living culinary icon—evolved for modern everyday lifestyles.',
        },
        {
          word: 'INDULGENCE',
          role: 'Brand Function',
          description:
            'Satisfying sweet pleasure across solo cravings, social hangouts, and family moments.',
        },
      ] satisfies BrandMantraPillar[],
    },
  },
  partB: {
    sectionLabel: 'PART B · PRODUCT LINE — “NHÃ VỊ NON SÔNG”',
    ribbonTitle: '4. PRODUCT VALUE PROPOSITION',
    lineLogoSrc:
      '/assets/aistudio/logo_nh__v__non_s_ng_gold-Picsart-AiImageEnhancer_f4a227fe.png',
    lineLogoAlt: 'Kem Tràng Tiền Since 1958 · Dòng Sản Phẩm Nhã Vị Non Sông',
    segments: [
      { text: 'Kem Tràng Tiền – Nhã Vị Non Sông', highlight: true },
      { text: ' delivers an ' },
      {
        text: 'effortless, lightly sweet, and genuinely smooth heritage indulgence',
        highlight: true,
      },
      { text: ' to ' },
      { text: 'The Heritage Sweet-Lovers', highlight: true },
      {
        text: ' seeking comforting local flavors for everyday cravings and family sharing, differentiated by a ',
      },
      {
        text: 'denser, creamier, reduced-sugar base',
        highlight: true,
      },
      { text: ' crafted with ' },
      {
        text: 'four authentic regional specialties topping from across Vietnam',
        highlight: true,
      },
      { text: ' and convenient ' },
      {
        text: 'WinMart / WinMart+ and branded store access',
        highlight: true,
      },
      { text: ' - backed by ' },
      { text: 'nearly 70 years of 1958 ice cream craft.', highlight: true },
    ] satisfies RichTextSegment[],
  },
};

export interface StrategicShiftRowData {
  id: 'brand' | 'think' | 'feel' | 'do';
  layer: 'brand' | 'consumer';
  dimension: string;
  currentStageTitle: string;
  desiredStageTitle: string;
  currentCopy: string;
  desiredCopy: string;
  currentMascotSrc?: string;
  desiredMascotSrc?: string;
  mascotAlt?: string;
}

export interface GetToByPillar {
  key: 'GET' | 'TO' | 'BY';
  label: string;
  copy: string;
}

export const SLIDE_12_DATA = {
  actionTitlePrefix: 'STRATEGIC APPROACH & GET–TO–BY',
  actionTitleBody: '— Repositioning Kem Tràng Tiền via “Nhã Vị Non Sông”',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  topLayerLabel: '1. TOP LAYER — BRAND SHIFT',
  middleLayerLabel: '2. MIDDLE LAYER — CONSUMER SHIFT (THE HERITAGE SWEET-LOVERS, AGED 18–35)',
  bottomLayerLabel: '3. BOTTOM LAYER — GET – TO – BY STATEMENT',
  brandShiftRow: {
    id: 'brand',
    layer: 'brand',
    dimension: 'MASTER BRAND',
    currentStageTitle: 'CURRENT STAGE (Master Brand)',
    desiredStageTitle: 'DESIRED STAGE (Master Brand)',
    currentCopy:
      'Relies passively on 1958 Hanoi nostalgia with overly sugary, icy recipes and limited retail presence—keeping Kem Tràng Tiền stuck as an occasional "try-it-once" souvenir.',
    desiredCopy:
      'Stands nationwide as Vietnam’s iconic Heritage ice cream brand—uniting nearly 70 years of 1958 craft with the new product line and expanded distribution across WinMart / WinMart+ and branded stores.',
  } satisfies StrategicShiftRowData,
  consumerShiftRows: [
    {
      id: 'think',
      layer: 'consumer',
      dimension: 'THINK',
      currentStageTitle: 'CURRENT STAGE (Consumer)',
      desiredStageTitle: 'DESIRED STAGE (Consumer)',
      currentCopy:
        'Kem Tràng Tiền is a famous old Hanoi brand, but its overly sweet, icy recipes and hard-to-find stores make it feel like an occasional souvenir rather than an everyday go-to.',
      desiredCopy:
        'I can enjoy authentic, genuinely smooth, and lightly sweet Vietnamese regional flavors right at the store down the street—anytime or to share with my family.',
      currentMascotSrc: '/assets/aistudio/1mascot_think_bu_n_6e3396ae.png',
      desiredMascotSrc: '/assets/aistudio/mascot_think_dui_fb79a672.png',
      mascotAlt: 'Kem Tràng Tiền Mascot THINK',
    },
    {
      id: 'feel',
      layer: 'consumer',
      dimension: 'FEEL',
      currentStageTitle: 'CURRENT STAGE (Consumer)',
      desiredStageTitle: 'DESIRED STAGE (Consumer)',
      currentCopy:
        'Respectful of its history, yet uninspired and disconnected from everyday dessert cravings.',
      desiredCopy:
        'Comforted, excited, and proud indulging in a modern Vietnamese craft icon worth sharing with friends and family.',
      currentMascotSrc: '/assets/aistudio/mascot_feel_bu_n_2212b9bb.png',
      desiredMascotSrc: '/assets/aistudio/mascot_feel_vui_a69707fa.png',
      mascotAlt: 'Kem Tràng Tiền Mascot FEEL',
    },
    {
      id: 'do',
      layer: 'consumer',
      dimension: 'DO',
      currentStageTitle: 'CURRENT STAGE (Consumer)',
      desiredStageTitle: 'DESIRED STAGE (Consumer)',
      currentCopy:
        'Rarely buy; opt for Western gelato or QSR soft-serve in daily life and only try Tràng Tiền occasionally.',
      desiredCopy:
        'Regularly grab Nhã Vị Non Sông sticks and 95g mini tubs at WinMart / WinMart+ (or fresh cones on-premise) for personal cravings, and bring 450g take-home boxes home for family desserts.',
      currentMascotSrc: '/assets/aistudio/mascot_do_b_n_d1aad750.png',
      desiredMascotSrc: '/assets/aistudio/mascot_do_vui__2__4b38ad8a.png',
      mascotAlt: 'Kem Tràng Tiền Mascot DO',
    },
  ] satisfies StrategicShiftRowData[],
  getToByPromptTitle: 'JTBD Statement',
  getToByPromptCopy: '',
  getToByPillars: [
    {
      key: 'GET',
      label: 'GET',
      copy: 'The Heritage Sweet-Lovers (aged 18–35)',
    },
    {
      key: 'TO',
      label: 'TO',
      copy: 'Shift from viewing Kem Tràng Tiền as an outdated, hard-to-find souvenir to embracing it as an everyday, comforting Vietnamese heritage indulgence for solo cravings, social hangouts, and family sharing.',
    },
    {
      key: 'BY',
      label: 'BY',
      copy: 'Launching “Nhã Vị Non Sông”, elevating 1958 craftsmanship with a denser, creamier, reduced-sugar base and four authentic regional specialties made effortlessly accessible across WinMart / WinMart+ and branded stores nationwide.',
    },
  ] satisfies GetToByPillar[],
};

export interface ImcOverviewPhaseData {
  id: 'phase-1' | 'phase-2' | 'phase-3';
  phaseHeader: string;
  monthRangeLabel: string;
  monthChips: string[];
  seasonOccasion: string;
  objectives: RichTextSegment[][];
  keyHooks: RichTextSegment[][];
  supportingActivities: RichTextSegment[][];
}

export const SLIDE_13_DATA = {
  actionTitlePrefix: 'IMC MASTER PLAN',
  actionTitleBody: '— 12-Month 3-Phase Rollout for “Nhã Vị Non Sông”',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  dimensionColumnHeader: 'DIMENSION',
  rowLabels: {
    timeline: 'TIMELINE',
    objectives: 'OBJECTIVES',
    bigIdeaKeyMessage: 'BIG IDEA &\nKEY MESSAGE',
    keyHook: 'KEY HOOK /\nACTIVITY',
    supporting: 'SUPPORTING\nACTIVITIES',
    alwaysOn: 'ALWAYS-ON',
  },
  bigIdeaLabel: 'BIG IDEA',
  bigIdeaCopy: 'Nét Xưa trong vị mới',
  keyMessageLabel: 'KEY MESSAGE',
  keyMessageCopy: '“Gói trọn phong vị, lưu giữ hồn di sản”',
  alwaysOnItems: [
    {
      number: '1',
      title: 'Owned Social Media',
      detail: '(Facebook, TikTok, Threads, Instagram)',
    },
    {
      number: '2',
      title: 'On-Premise Branded Store Display',
      detail: '',
    },
    {
      number: '3',
      title: 'WinMart / WinMart+ Year-Round Freezer Branding & App Visibility',
      detail: '',
    },
    {
      number: '4',
      title: 'Food Delivery Apps',
      detail: '(GrabFood, ShopeeFood) & Local SEO',
    },
    {
      number: '5',
      title: 'Micro-KOC Seeding & Texture ASMR',
      detail: '',
    },
  ],
  phases: [
    {
      id: 'phase-1',
      phaseHeader: 'PHASE 1: AWARENESS',
      monthRangeLabel: 'Month 1 – Month 3',
      monthChips: ['M1', 'M2', 'M3'],
      seasonOccasion: 'Tết & New Year Launch',
      objectives: [
        [
          { text: 'Build nationwide awareness of ' },
          { text: '“Nhã Vị Non Sông”', highlight: true },
          { text: ' and signal brand modernization during Tết.' },
        ],
        [
          { text: 'Drive branded store trial and kick off ' },
          { text: 'WinMart / WinMart+', highlight: true },
          { text: ' retail distribution.' },
        ],
      ],
      keyHooks: [
        [
          { text: 'Hero Brand Film & Short Cut-Downs: ', highlight: true },
          { text: '“Gói Hương Đất Việt, Đón Tết Sang Trang” (YouTube Ads & TikTok/Reels)' },
        ],
      ],
      supportingActivities: [
        [
          { text: 'Festive OOH & Motion DOOH ', highlight: true },
          { text: '(“Phố Xuân Thay Sắc” & “Dặm Đường Đất Việt”)' },
        ],
        [
          { text: 'Social Amplification & KOC Seeding ', highlight: true },
          { text: '(“Tinh Hoa Đặc Sản Ba Miền”)' },
        ],
        [
          { text: '“Taste of Vietnamese Heritage” In-Store Sampling ', highlight: true },
          { text: '(Cones, Heritage Cups, Tea Pairings)' },
        ],
        [
          { text: 'Distribution Rollout ', highlight: true },
          { text: '(“Tìm Vị Mới Gần Bạn”)' },
        ],
      ],
    },
    {
      id: 'phase-2',
      phaseHeader: 'PHASE 2: ENGAGE',
      monthRangeLabel: 'Month 4 – Month 7',
      monthChips: ['M4', 'M5', 'M6', 'M7'],
      seasonOccasion: '30/4 Liberation Day & Peak Summer',
      objectives: [
        [
          { text: 'Drive peak summer trial and repeat buys led by ' },
          { text: 'Kem Bơ Đắk Lắk', highlight: true },
          { text: ' and ' },
          { text: 'Kem Xoài Cát Hòa Lộc.', highlight: true },
        ],
        [
          { text: 'Spark HCMC–Hanoi engagement via ' },
          { text: '30/4 collectibles', highlight: true },
          { text: ' and grow take-home multipack/tub stocking.' },
        ],
      ],
      keyHooks: [
        [
          { text: '30/4 Activation: ', highlight: true },
          {
            text: '“Nhã Vị Non Sông” Cart (Dinh Độc Lập) & Boxed Stick Flag Stickers (“Ăn Hết Kem, Dán Cờ Check-In”)',
          },
        ],
        [
          { text: 'Weather-Triggered Summer DOOH ', highlight: true },
          { text: '(35°C+ Heat Trigger & Dynamic QR Vouchers)' },
        ],
      ],
      supportingActivities: [
        [
          { text: '“Mâm Cơm Hè Trọn Vị” WinMart Promo: ', highlight: true },
          { text: 'Buy 450g Big Tub, Get Blind-Bag Heritage Keychain (WinMart/WinMart+)' },
        ],
        [
          { text: 'Origin & Farm Story Reels ', highlight: true },
          { text: '(Xoài Cát Hòa Lộc & Bơ Đắk Lắk Farm Stories)' },
        ],
        [
          { text: 'Hyper-Local Geotargeted Mobile Ads ', highlight: true },
          { text: '(1–2 km Radius)' },
        ],
      ],
    },
    {
      id: 'phase-3',
      phaseHeader: 'PHASE 3: AMPLIFY',
      monthRangeLabel: 'Month 8 – Month 12',
      monthChips: ['M8', 'M9', 'M10', 'M11', 'M12'],
      seasonOccasion: '2/9 National Day, Mid-Autumn & Autumn Cốm',
      objectives: [
        [
          { text: 'Leverage ' },
          { text: '2/9 pride, Mid-Autumn (Tết Đoàn Viên), and Autumn Cốm', highlight: true },
          { text: ' to build after-dinner habits.' },
        ],
        [
          { text: 'Break "summer-only" seasonality and convert check-ins into ' },
          { text: '450g family tub sales.', highlight: true },
        ],
      ],
      keyHooks: [
        [
          { text: '2/9 Activation: ', highlight: true },
          { text: '“Kem Độc Lập” Carts (Ba Đình) & Flag-Stick Paper Boxes' },
        ],
      ],
      supportingActivities: [
        [
          { text: 'Mid-Autumn Challenge: ', highlight: true },
          { text: '“Phá Cỗ Vị Mới – Đoàn Viên Trăng Rằm” (#TrangTienTrungThu)' },
        ],
        [
          { text: 'Trend-Jacking: ', highlight: true },
          { text: '“Từ Xôi Cốm Vỉa Hè Đến Heritage Cup”' },
        ],
        [
          { text: 'WinMart Evening Receipt Voucher & Combo (16:30–19:30): ', highlight: true },
          { text: '10k VND Vouchers on Fresh-Food Receipts' },
        ],
      ],
    },
  ] satisfies ImcOverviewPhaseData[],
};

export interface Phase1SmartObjectiveData {
  id: string;
  primaryMetric: string;
  secondaryMetric: string;
  segments: RichTextSegment[];
}

export interface Phase1FlipCardData {
  id: string;
  slotIndex: 0 | 1 | 2 | 3;
  kicker: string;
  title: string;
  segments: RichTextSegment[];
  imageSrc: string;
  imageAlt: string;
  visualCaption: string;
}

export const SLIDE_14_DATA = {
  actionTitlePrefix: 'PHASE 1: AWARENESS',
  actionTitleBody: '— Months 1–3 · Tết & New Year Launch',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  objectivesHeading: 'SMART OBJECTIVES',
  keyHookHeading: 'KEY HOOK · HERO ACTIVATION',
  supportingHeading: 'SUPPORTING ACTIVITIES',
  smartObjectives: [
    {
      id: 'awareness',
      primaryMetric: '25%',
      secondaryMetric: '8M+ Views',
      segments: [
        { text: 'Reach ' },
        { text: '25% brand awareness', highlight: true },
        { text: ' among The Heritage Sweet-Lovers (18–35) via ' },
        { text: '8M+ video views', highlight: true },
        { text: ' in 3 months.' },
      ],
    },
    {
      id: 'trial',
      primaryMetric: '150K+',
      secondaryMetric: '≥20% Conv.',
      segments: [
        { text: 'Recruit ' },
        { text: '150,000+ first-time buyers', highlight: true },
        { text: ', converting ' },
        { text: '≥20%', highlight: true },
        { text: ' of in-store taste-testers into paying customers.' },
      ],
    },
    {
      id: 'volume',
      primaryMetric: '350K+',
      secondaryMetric: 'By Month 3',
      segments: [
        { text: 'Sell ' },
        { text: '350,000+ units', highlight: true },
        { text: ' across Kem Tràng Tiền stores and ' },
        { text: 'WinMart / WinMart+', highlight: true },
        { text: ' by Month 3.' },
      ],
    },
  ] satisfies Phase1SmartObjectiveData[],
  keyHook: {
    id: 'hero-film',
    slotIndex: 0,
    kicker: 'KEY HOOK · HERO BRAND FILM',
    title: '“Gói Hương Đất Việt, Đón Tết Sang Trang”',
    segments: [
      { text: 'YouTube Ads & TikTok/Reels', highlight: true },
      {
        text: ' cut-downs showcasing 4 regional flavors and elevated on-premise serves.',
      },
    ],
    imageSrc: '/assets/aistudio/Young_adults_celebrating_T_t_wit__d2f5cbb2_f2790729.png',
    imageAlt:
      'Hero Brand Film showcased across YouTube desktop player and mobile Reels celebrating Tết with Kem Tràng Tiền',
    visualCaption: 'YouTube Masthead & TikTok/Reels Tết Cut-Downs',
  } satisfies Phase1FlipCardData,
  supportingActivities: [
    {
      id: 'ooh-dooh',
      slotIndex: 1,
      kicker: 'SUPPORTING 01 · OOH & MALL DOOH',
      title: 'Festive OOH & Mall DOOH',
      segments: [
        { text: 'Central billboards ', highlight: true },
        { text: '(Hanoi, Da Nang, HCMC) and ' },
        { text: 'North-to-South ingredient motion graphics.', highlight: true },
      ],
      imageSrc: '/assets/aistudio/Digital_billboard_displaying_foo__941c8dd8_082c21e4.png',
      imageAlt:
        'Central street billboard and luxury mall DOOH column screen displaying Nhã Vị Non Sông Tet collection',
      visualCaption: 'Central City Billboards & Luxury Mall DOOH',
    },
    {
      id: 'koc-locator',
      slotIndex: 2,
      kicker: 'SUPPORTING 02 · CREATORS & RETAIL',
      title: 'KOC Seeding & Store Locator',
      segments: [
        { text: 'Food/travel creator reviews plus ' },
        { text: 'channel guides', highlight: true },
        { text: ' (branded stores vs. ' },
        { text: 'WinMart / WinMart+', highlight: true },
        { text: ').' },
      ],
      imageSrc: '/assets/aistudio/Split-screen_commercial_ice_crea__d5b575b1_d0eb8b25.png',
      imageAlt:
        'Split showcase of Kem Tràng Tiền branded parlor counter and WinMart supermarket freezer merchandising',
      visualCaption: 'Branded Flagship Counters & WinMart / WinMart+ Freezers',
    },
    {
      id: 'sampling',
      slotIndex: 3,
      kicker: 'SUPPORTING 03 · IN-STORE EXPERIENCE',
      title: '“Taste of Vietnamese Heritage” Sampling',
      segments: [
        { text: 'Live tastings for ' },
        { text: 'fresh cones, Heritage Cups, and tea pairings', highlight: true },
        { text: ' at branded stores.' },
      ],
      imageSrc: '/assets/aistudio/image_8c19c86f.png',
      imageAlt:
        'In-store sampling platter with fresh waffle cone, Kem Tràng Tiền Heritage Cup, and green tea ice cream floats',
      visualCaption: 'Fresh Cones, Heritage Cups & Tea Pairings Tasting',
    },
  ] satisfies Phase1FlipCardData[],
};

export interface Phase2FlipCardData {
  id: string;
  slotIndex: 0 | 1 | 2 | 3 | 4;
  kicker: string;
  title: string;
  segments: RichTextSegment[];
  imageSrc: string;
  imageAlt: string;
  visualCaption: string;
}

export const SLIDE_15_DATA = {
  actionTitlePrefix: 'PHASE 2: ENGAGE',
  actionTitleBody: '— Months 4–7 · 30/4 Holiday & Peak Summer',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  objectivesHeading: 'SMART OBJECTIVES',
  keyHooksHeading: 'KEY HOOKS · HERO ACTIVATIONS',
  supportingHeading: 'SUPPORTING ACTIVITIES',
  smartObjectives: [
    {
      id: 'awareness-lift',
      primaryMetric: '25→35%',
      secondaryMetric: '6M+ · 50K QR',
      segments: [
        { text: 'Lift brand awareness from ' },
        { text: '25% to 35%', highlight: true },
        { text: ' via ' },
        { text: '6M+ video views', highlight: true },
        { text: ' and ' },
        { text: '50,000+ QR voucher scans', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 'buyers-units',
      primaryMetric: '220K+',
      secondaryMetric: '700K+ Units',
      segments: [
        { text: 'Attract ' },
        { text: '220,000+ new buyers', highlight: true },
        { text: ' and sell ' },
        { text: '700,000+ units', highlight: true },
        { text: ' across HCMC & Hanoi (led by ' },
        { text: 'Bơ Đắk Lắk', highlight: true },
        { text: ' & ' },
        { text: 'Xoài Cát Hòa Lộc', highlight: true },
        { text: ').' },
      ],
    },
    {
      id: 'repeat-tubs',
      primaryMetric: '≥30%',
      secondaryMetric: '25% 450g Tubs',
      segments: [
        { text: 'Reach ' },
        { text: '≥30% repeat purchases', highlight: true },
        { text: ', growing ' },
        { text: '450g family tubs', highlight: true },
        { text: ' to ' },
        { text: '25% of WinMart / WinMart+ sales', highlight: true },
        { text: '.' },
      ],
    },
  ] satisfies Phase1SmartObjectiveData[],
  keyHooks: [
    {
      id: 'independence-palace-cart',
      slotIndex: 0,
      kicker: 'KEY HOOK 01 · 30/4 ACTIVATION',
      title: '30/4 Dinh Độc Lập Cart & Flag-Sticker Boxes',
      segments: [
        { text: '“Nhã Vị Non Sông”', highlight: true },
        { text: ' cart at ' },
        { text: 'Dinh Độc Lập', highlight: true },
        { text: '; boxed stick ice creams carry a ' },
        { text: 'fold-over Vietnamese flag sticker', highlight: true },
        { text: ' inside (“Ăn Hết Kem, Dán Cờ Check-In”).' },
      ],
      imageSrc: '/assets/aistudio/image_698b5a03.png',
      imageAlt:
        'Kem Tràng Tiền Nhã Vị Non Sông stick ice cream paper box with Vietnamese flag stick in front of Dinh Độc Lập',
      visualCaption: 'Dinh Độc Lập Pop-Up Cart & In-Box Flag Sticker',
    },
    {
      id: 'weather-dooh',
      slotIndex: 1,
      kicker: 'KEY HOOK 02 · PEAK SUMMER',
      title: 'Weather-Triggered DOOH (May–Jul)',
      segments: [
        { text: 'HCMC & Hanoi screens trigger ' },
        { text: 'cooling visuals + instant QR combo vouchers', highlight: true },
        { text: ' when heat hits ' },
        { text: '35°C+', highlight: true },
        { text: '.' },
      ],
      imageSrc: '/assets/aistudio/image_a9a438c4.png',
      imageAlt:
        'HCMC street DOOH screen displaying 35°C+ heat trigger cooling ice cream bowls and QR voucher stamp',
      visualCaption: '35°C+ Heat-Triggered DOOH & QR Combo Vouchers',
    },
  ] satisfies Phase2FlipCardData[],
  supportingActivities: [
    {
      id: 'winmart-keychain-promo',
      slotIndex: 2,
      kicker: 'SUPPORTING 01 · WINMART PROMO',
      title: '“Mâm Cơm Hè Trọn Vị” — 450g Tub & Keychain',
      segments: [
        { text: 'Buy a ' },
        { text: '450g big tub', highlight: true },
        { text: ' at ' },
        { text: 'WinMart / WinMart+', highlight: true },
        { text: ' to receive a collectible ' },
        { text: 'blind-bag heritage keychain', highlight: true },
        { text: ' gift.' },
      ],
      imageSrc: '/assets/aistudio/image_f3bd4f92.png',
      imageAlt:
        'Kem Tràng Tiền 450g Xoài Cát Hòa Lộc big tub paired with blind-bag pouch and three heritage landmark keychains',
      visualCaption: '450g Big Tub & Collectible Blind-Bag Keychains',
    },
    {
      id: 'origin-farm-reels',
      slotIndex: 3,
      kicker: 'SUPPORTING 02 · ORIGIN FARM STORY',
      title: 'Origin & Farm Story Reels',
      segments: [
        { text: 'Short origin reels spotlighting ' },
        { text: 'Xoài Cát Hòa Lộc', highlight: true },
        { text: ' orchards and ' },
        { text: 'Bơ Đắk Lắk', highlight: true },
        { text: ' highland farms behind every scoop.' },
      ],
      imageSrc: '/assets/aistudio/image_f0b9e765.png',
      imageAlt:
        'Mobile origin story reel contrasting Đắk Lắk avocado highland farm and Hòa Lộc mango orchard behind ice cream cups',
      visualCaption: 'Xoài Cát Hòa Lộc & Bơ Đắk Lắk Farm Story Reels',
    },
    {
      id: 'hyperlocal-mobile',
      slotIndex: 4,
      kicker: 'SUPPORTING 03 · PROXIMITY ADS',
      title: 'Hyper-Local Mobile Ads',
      segments: [
        { text: '1–2 km geo-ads', highlight: true },
        { text: ' around WinMart and kiosks during ' },
        { text: 'afternoon heat and post-dinner hours', highlight: true },
        { text: '.' },
      ],
      imageSrc: '/assets/aistudio/image_4e595204.png',
      imageAlt:
        'Smartphone screen displaying Kem Tràng Tiền geo-targeted ad 1.2 km away from WinMart with Giải Nhiệt Ngay button',
      visualCaption: '1–2 km Geo-Ads Near WinMart & Street Kiosks',
    },
  ] satisfies Phase2FlipCardData[],
};

export const SLIDE_16_DATA = {
  actionTitlePrefix: 'PHASE 3: AMPLIFY',
  actionTitleBody: '— Months 8–12 · 2/9 National Day, Mid-Autumn & Autumn Cốm',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  objectivesHeading: 'SMART OBJECTIVES',
  keyHookHeading: 'KEY HOOK · HERO ACTIVATION',
  supportingHeading: 'SUPPORTING ACTIVITIES',
  keyHookFooterTag: 'Ba Đình Square Pop-Up · Fold-Over Flag Stickers',
  keyHookBackBadge: '2/9 Hero Activation Visual',
  smartObjectives: [
    {
      id: 'awareness-ugc',
      primaryMetric: '40%',
      secondaryMetric: '4M+ · 15K+',
      segments: [
        { text: 'Achieve ' },
        { text: '40% total brand awareness', highlight: true },
        { text: ' via ' },
        { text: '4M+ video views', highlight: true },
        { text: ' and ' },
        { text: '15,000+ check-in/challenge posts', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 'buyers-conversion',
      primaryMetric: '130K+',
      secondaryMetric: '450K+ · ≥25%',
      segments: [
        { text: 'Add ' },
        { text: '130,000+ new buyers', highlight: true },
        { text: ' and sell ' },
        { text: '450,000+ units', highlight: true },
        { text: ', converting ' },
        { text: '≥25% of WinMart evening receipt voucher users', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 'repeat-tub-share',
      primaryMetric: '≥35%',
      secondaryMetric: '35% 450g Tubs',
      segments: [
        { text: 'Sustain ' },
        { text: '≥35% repeat purchase rate', highlight: true },
        { text: '; elevate ' },
        { text: '450g family tubs', highlight: true },
        { text: ' to ' },
        { text: '35% of total WinMart / WinMart+ sales', highlight: true },
        { text: ' by Month 12.' },
      ],
    },
  ] satisfies Phase1SmartObjectiveData[],
  keyHook: {
    id: 'kem-doc-lap-cart',
    slotIndex: 0,
    kicker: 'KEY HOOK · 2/9 NATIONAL DAY',
    title: '2/9 “Kem Độc Lập” Carts (Ba Đình)',
    segments: [
      { text: 'Pop-up Heritage Cups near ' },
      { text: 'Ba Đình Square', highlight: true },
      { text: ' + boxed single-stick packs carrying ' },
      { text: 'fold-over Vietnamese flag stickers', highlight: true },
      { text: ' for National Day photo check-ins.' },
    ],
    imageSrc: '/assets/aistudio/image_42e5f901.png',
    imageAlt:
      'Kem Cốm Làng Vòng boxed ice cream stick held alongside a Vietnamese flag in front of Ba Đình Square',
    visualCaption: 'Ba Đình Square Pop-Up Cart & Boxed Flag Check-In',
  } satisfies Phase1FlipCardData,
  supportingActivities: [
    {
      id: 'mid-autumn-ugc',
      slotIndex: 1,
      kicker: 'SUPPORTING 01 · SEASONAL UGC',
      title: 'Mid-Autumn Challenge (#TrangTienTrungThu)',
      segments: [
        { text: 'Nationwide UGC pairing ' },
        { text: '450g tubs with mooncakes', highlight: true },
        { text: ' (“Phá Cỗ Vị Mới – Đoàn Viên Trăng Rằm”) to win ' },
        { text: 'WinMart+ & Bát Tràng gifts', highlight: true },
        { text: '.' },
      ],
      imageSrc: '/assets/aistudio/image_c45f807e.png',
      imageAlt:
        'Vietnamese multi-generational family celebrating Mid-Autumn around 450g Kem Tràng Tiền tub, mooncakes, and #TrangTienTrungThu photo frame',
      visualCaption: 'Family Mid-Autumn Feast & #TrangTienTrungThu UGC',
    },
    {
      id: 'autumn-trend-jacking',
      slotIndex: 2,
      kicker: 'SUPPORTING 02 · AUTUMN TREND-JACKING',
      title: 'Trend-Jacking: “Từ Xôi Cốm Vỉa Hè Đến Heritage Cup”',
      segments: [
        { text: 'Bridge viral autumn ' },
        { text: 'Xôi Cốm street-food check-ins', highlight: true },
        { text: ' into indulgent ' },
        { text: 'Heritage Cups & 450g family tubs', highlight: true },
        { text: '.' },
      ],
      imageSrc: '/assets/aistudio/image_b73e6cab.png',
      imageAlt:
        'Traditional lotus-leaf Xôi Cốm served beside Kem Cốm Làng Vòng cone, Heritage Cup, and green sticky-rice ice cream floats',
      visualCaption: 'Autumn Xôi Cốm → Heritage Cup & 450g Tub Pairings',
    },
    {
      id: 'winmart-evening-receipt',
      slotIndex: 3,
      kicker: 'SUPPORTING 03 · BOTTOM-FUNNEL RETAIL',
      title: 'WinMart Evening Receipt Voucher & Combo (16:30–19:30)',
      segments: [
        { text: 'Print ' },
        { text: '10,000 VND instant tub vouchers', highlight: true },
        { text: ' & ' },
        { text: '450g dinner-combo prompts', highlight: true },
        { text: ' on evening fresh-food checkout receipts at WinMart / WinMart+.' },
      ],
      imageSrc: '/assets/aistudio/image_1b40ba18.png',
      imageAlt:
        'Customer holding WinMart evening checkout receipt showing Combo Tối Đoàn Viên 10,000đ voucher beside 450g Kem Tràng Tiền tub and groceries',
      visualCaption: '16:30–19:30 Fresh-Food Receipt 10k Voucher & 450g Combo',
    },
  ] satisfies Phase1FlipCardData[],
};

export interface BudgetRowDetailItem {
  item: string;
  timing: string;
  qtySpec: string;
  unitCost: string;
  total: string;
}

export interface BudgetAllocationRow {
  id: string;
  label: string;
  amountVnd: number;
  amountDisplay: string;
  categoryType: 'ATL' | 'BTL' | 'CONTINGENCY' | 'OPS' | 'RESERVE';
  isReserve?: boolean;
  details: BudgetRowDetailItem[];
}

export interface BudgetAllocationColumn {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'ops-support';
  group: 'imc' | 'ops';
  headerTitle: string;
  headerSubtitle: string;
  amountHeaderLabel: string;
  activityHeaderLabel: string;
  rows: BudgetAllocationRow[];
  shareOfTotal: string;
  subtotalDisplay: string;
  footerMeta: string;
}

export const SLIDE_17_DATA = {
  actionTitlePrefix: 'BUDGET ALLOCATION:',
  actionTitleBody: '12-Month Launch Investment Breakdown',
  headerLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  headerLogoAlt: 'Kem Tràng Tiền Since 1958',
  botanicalBgSrc: '/assets/aistudio/green_bg_782cd633.jpg',
  headerTotals: {
    imcLabel: 'IMC Plan',
    imcValue: '7.532.500.000 ₫',
    opsLabel: 'Ops & Risk',
    opsValue: '2.310.000.000 ₫',
    totalLabel: 'TOTAL',
    totalValue: '9.842.500.000 ₫',
    capNote: '8.00B₫ IMC Cap · 467.5M₫ Buffer',
  },
  groupHeaders: {
    imcTitle: 'IMC MARKETING EXECUTION · 7.532.500.000 ₫ (76.53%)',
    imcMeta: 'Approved Cap: 8.000.000.000 ₫ · Unallocated Buffer: 467.500.000 ₫',
    opsTitle: 'OPERATIONS, R&D & LOGISTICS · 2.310.000.000 ₫ (23.47%)',
    opsMeta: 'Incremental Launch Support (M1–M12)',
  },
  columns: [
    {
      id: 'phase-1',
      group: 'imc',
      headerTitle: 'Phase 1: Awareness',
      headerSubtitle: 'Months 1–3 · Tết Launch',
      activityHeaderLabel: 'Activities',
      amountHeaderLabel: 'Budget',
      shareOfTotal: '29.57%',
      subtotalDisplay: '2.910.000.000 ₫',
      footerMeta: 'ATL 83.0% · BTL 12.2% · Cap 3.00B₫',
      rows: [
        {
          id: 'p1-hero-prod',
          label: 'Hero TVC & DOOH Prod',
          amountVnd: 475000000,
          amountDisplay: '475.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '1 Hero TVC (45s) "Gói Hương Đất Việt, Đón Tết Sang Trang" + 15s/6s cutdowns',
              timing: 'Pre-launch (M1)',
              qtySpec: '1 Package',
              unitCost: '380.000.000 ₫',
              total: '380.000.000 ₫',
            },
            {
              item: '15s regional-ingredient DOOH motion graphic + Master KV (4 flavors)',
              timing: 'Pre-launch (M1)',
              qtySpec: '1 Package',
              unitCost: '95.000.000 ₫',
              total: '95.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-ooh-dooh',
          label: 'OOH & Mall DOOH',
          amountVnd: 770000000,
          amountDisplay: '770.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'Central billboards / panos in Hanoi, Da Nang & HCMC (6 weeks Tết peak)',
              timing: 'Tết Peak (6 Wks)',
              qtySpec: '4 Locations',
              unitCost: '110.000.000 ₫',
              total: '440.000.000 ₫',
            },
            {
              item: 'Mall & street LED screens (15s spot, 100 spots/day for 4 weeks)',
              timing: '4 Weeks',
              qtySpec: '6 Screens',
              unitCost: '55.000.000 ₫',
              total: '330.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-paid-social',
          label: 'Paid Social & Video',
          amountVnd: 764000000,
          amountDisplay: '764.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'YouTube TrueView In-stream + Bumper Ads (10.0M impressions)',
              timing: 'Months 1–3',
              qtySpec: '10,000 CPM',
              unitCost: '20.000 ₫',
              total: '200.000.000 ₫',
            },
            {
              item: 'TikTok TopView / In-Feed & Spark Ads (12.0M impressions)',
              timing: 'Months 1–3',
              qtySpec: '12,000 CPM',
              unitCost: '32.000 ₫',
              total: '384.000.000 ₫',
            },
            {
              item: 'Facebook & Instagram Reach & Video Views (10.0M impressions)',
              timing: 'Months 1–3',
              qtySpec: '10,000 CPM',
              unitCost: '18.000 ₫',
              total: '180.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-owned',
          label: 'Owned Reels & Locator',
          amountVnd: 105000000,
          amountDisplay: '105.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '10 TikTok/Reels videos: "Tinh Hoa Đặc Sản Ba Miền"',
              timing: 'Months 1–3',
              qtySpec: '10 Videos',
              unitCost: '6.500.000 ₫',
              total: '65.000.000 ₫',
            },
            {
              item: '20 Store directory, WinMart+ availability & storytelling posts',
              timing: 'Months 1–3',
              qtySpec: '20 Posts',
              unitCost: '2.000.000 ₫',
              total: '40.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-kol-pr',
          label: 'KOL / KOC & PR Seeding',
          amountVnd: 300000000,
          amountDisplay: '300.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '3 Macro Food & Travel Creators visiting flagship stores',
              timing: 'Months 1–2',
              qtySpec: '3 KOLs',
              unitCost: '55.000.000 ₫',
              total: '165.000.000 ₫',
            },
            {
              item: '20 Micro KOCs creating store check-in & taste-test videos (HN/DN/HCMC)',
              timing: 'Months 1–3',
              qtySpec: '20 KOCs',
              unitCost: '3.500.000 ₫',
              total: '70.000.000 ₫',
            },
            {
              item: '12 Food/Travel FB group seedings (36 threads) + 6 PR articles',
              timing: 'Months 1–3',
              qtySpec: '1 Package',
              unitCost: '65.000.000 ₫',
              total: '65.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-posm-sampling',
          label: 'POSM & Store Sampling',
          amountVnd: 356000000,
          amountDisplay: '356.000.000 ₫',
          categoryType: 'BTL',
          details: [
            {
              item: '"Taste of Vietnamese Heritage" POSM & decor at 10 priority stores',
              timing: 'Pre-Tết – M3',
              qtySpec: '10 Stores',
              unitCost: '14.000.000 ₫',
              total: '140.000.000 ₫',
            },
            {
              item: 'Shelf talkers, wobblers & freezer stickers across 120 WinMart/WM+ outlets',
              timing: 'Pre-Tết – M3',
              qtySpec: '120 Outlets',
              unitCost: '600.000 ₫',
              total: '72.000.000 ₫',
            },
            {
              item: 'Weekend sampling booths at 6 top stores (14,400 samples across 4 weekends)',
              timing: '4 Peak Wknds',
              qtySpec: '6 Stores',
              unitCost: '24.000.000 ₫',
              total: '144.000.000 ₫',
            },
          ],
        },
        {
          id: 'p1-contingency',
          label: 'Tết Peak Contingency',
          amountVnd: 140000000,
          amountDisplay: '140.000.000 ₫',
          categoryType: 'CONTINGENCY',
          isReserve: true,
          details: [
            {
              item: 'Tết holiday media CPM inflation, PG overtime & POSM logistics buffer (~4.8%)',
              timing: 'Months 1–3',
              qtySpec: '1 Package',
              unitCost: '140.000.000 ₫',
              total: '140.000.000 ₫',
            },
          ],
        },
      ],
    },
    {
      id: 'phase-2',
      group: 'imc',
      headerTitle: 'Phase 2: Engage',
      headerSubtitle: 'Months 4–7 · 30/4 & Summer',
      activityHeaderLabel: 'Activities',
      amountHeaderLabel: 'Budget',
      shareOfTotal: '29.67%',
      subtotalDisplay: '2.920.500.000 ₫',
      footerMeta: 'ATL 65.1% · BTL 30.1% · Cap 3.00B₫',
      rows: [
        {
          id: 'p2-dooh-prod',
          label: '35°C+ DOOH & KV Prod',
          amountVnd: 130000000,
          amountDisplay: '130.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '35°C+ temperature-activated DOOH motion (Bơ & Xoài) + dynamic QR API + 30/4 KV set',
              timing: 'Month 4',
              qtySpec: '1 Package',
              unitCost: '130.000.000 ₫',
              total: '130.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-dooh-media',
          label: 'DOOH & Transit LED',
          amountVnd: 660000000,
          amountDisplay: '660.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'Intersection, mall & WinMart LED screens in HCMC & HN (8 peak summer weeks)',
              timing: 'Months 5–7',
              qtySpec: '8 Screens',
              unitCost: '60.000.000 ₫',
              total: '480.000.000 ₫',
            },
            {
              item: 'Residential elevator LCDs & bus shelters near WinMart hubs (12 weeks)',
              timing: 'Months 4–7',
              qtySpec: '40 Locations',
              unitCost: '4.500.000 ₫',
              total: '180.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-paid-social',
          label: 'Paid Social & Geo-Ads',
          amountVnd: 600000000,
          amountDisplay: '600.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'TikTok In-Feed & Spark Ads amplifying 30/4 check-ins & tub keychains (12.0M imp.)',
              timing: 'Months 4–7',
              qtySpec: '12,000 CPM',
              unitCost: '30.000 ₫',
              total: '360.000.000 ₫',
            },
            {
              item: 'Meta hyper-local 1–2 km geo-ads around WinMart & kiosks (12.0M imp.)',
              timing: 'Months 4–7',
              qtySpec: '12,000 CPM',
              unitCost: '20.000 ₫',
              total: '240.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-farm-reels',
          label: 'Origin Reels & Social',
          amountVnd: 134000000,
          amountDisplay: '134.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '12 Origin & Farm Story Reels (Xoài Cát Hòa Lộc orchards & Bơ Đắk Lắk farms)',
              timing: 'Months 4–7',
              qtySpec: '12 Videos',
              unitCost: '6.500.000 ₫',
              total: '78.000.000 ₫',
            },
            {
              item: '28 Social posts for 30/4 schedule, DIY flag-stick & WinMart 450g keychain promo',
              timing: 'Months 4–7',
              qtySpec: '28 Posts',
              unitCost: '2.000.000 ₫',
              total: '56.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-kol-pr',
          label: 'KOL / KOC & PR Seeding',
          amountVnd: 377500000,
          amountDisplay: '377.500.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '4 Macro Creators (2 HCMC, 2 HN) for 30/4 cart check-ins & 450g unboxings',
              timing: 'Months 4–5',
              qtySpec: '4 KOLs',
              unitCost: '55.000.000 ₫',
              total: '220.000.000 ₫',
            },
            {
              item: '25 Micro KOCs reviewing Bơ Đắk Lắk / Xoài Cát Hòa Lộc & 30/4 flags',
              timing: 'Months 4–7',
              qtySpec: '25 KOCs',
              unitCost: '3.500.000 ₫',
              total: '87.500.000 ₫',
            },
            {
              item: '15 Food & parenting FB seedings (45 threads) + 6 PR articles',
              timing: 'Months 4–7',
              qtySpec: '1 Package',
              unitCost: '70.000.000 ₫',
              total: '70.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-304-cart',
          label: '30/4 Cart & Flag Boxes',
          amountVnd: 195000000,
          amountDisplay: '195.000.000 ₫',
          categoryType: 'BTL',
          details: [
            {
              item: '2 Vintage-heritage pop-up cart clusters near Dinh Độc Lập (HCMC)',
              timing: 'Month 4 (30/4)',
              qtySpec: '2 Clusters',
              unitCost: '65.000.000 ₫',
              total: '130.000.000 ₫',
            },
            {
              item: '40,000 die-cut double-sided fold-over flag stickers + 15,000 cup sleeves',
              timing: 'Months 4–5',
              qtySpec: '1 Package',
              unitCost: '65.000.000 ₫',
              total: '65.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-winmart-posm',
          label: '450g Tub Promo & POSM',
          amountVnd: 684000000,
          amountDisplay: '684.000.000 ₫',
          categoryType: 'BTL',
          details: [
            {
              item: '15,000 collectible blind-bag heritage keychains (3 designs) with 450g big tubs',
              timing: 'Months 4–7',
              qtySpec: '15,000 Pieces',
              unitCost: '14.000 ₫',
              total: '210.000.000 ₫',
            },
            {
              item: 'Standees, 30/4 photo frames & menu boards at 12 flagship/kiosk hubs',
              timing: 'Pre-30/4 – M7',
              qtySpec: '12 Stores',
              unitCost: '12.000.000 ₫',
              total: '144.000.000 ₫',
            },
            {
              item: 'Shelf talkers & keychain promo wobblers across 150 WinMart/WinMart+ outlets',
              timing: 'Months 4–7',
              qtySpec: '150 Outlets',
              unitCost: '600.000 ₫',
              total: '90.000.000 ₫',
            },
            {
              item: 'Weekend summer blind-taste booths at 8 WinMart/kiosk hubs (24,000 samples)',
              timing: '6 Weekends',
              qtySpec: '8 Stores',
              unitCost: '30.000.000 ₫',
              total: '240.000.000 ₫',
            },
          ],
        },
        {
          id: 'p2-contingency',
          label: 'Summer Contingency',
          amountVnd: 140000000,
          amountDisplay: '140.000.000 ₫',
          categoryType: 'CONTINGENCY',
          isReserve: true,
          details: [
            {
              item: 'Dinh Độc Lập cart logistics, summer DOOH/CPM variance & collectible restock (~4.8%)',
              timing: 'Months 4–7',
              qtySpec: '1 Package',
              unitCost: '140.000.000 ₫',
              total: '140.000.000 ₫',
            },
          ],
        },
      ],
    },
    {
      id: 'phase-3',
      group: 'imc',
      headerTitle: 'Phase 3: Amplify',
      headerSubtitle: 'Months 8–12 · 2/9 & Autumn',
      activityHeaderLabel: 'Activities',
      amountHeaderLabel: 'Budget',
      shareOfTotal: '17.29%',
      subtotalDisplay: '1.702.000.000 ₫',
      footerMeta: 'ATL 47.9% · BTL 47.1% · Cap 2.00B₫',
      rows: [
        {
          id: 'p3-badinh-carts',
          label: '2/9 Ba Đình Carts & Flags',
          amountVnd: 255000000,
          amountDisplay: '255.000.000 ₫',
          categoryType: 'BTL',
          details: [
            {
              item: '3 pop-up cart clusters near Ba Đình Square + boxed stick fold-over flag stickers',
              timing: 'Month 8 (2/9)',
              qtySpec: '3 Clusters',
              unitCost: '85.000.000 ₫',
              total: '255.000.000 ₫',
            },
          ],
        },
        {
          id: 'p3-mid-autumn',
          label: 'Mid-Autumn UGC (#TT)',
          amountVnd: 280000000,
          amountDisplay: '280.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '"Phá Cỗ Vị Mới – Đoàn Viên Trăng Rằm" (#TrangTienTrungThu) CapCut + WinMart+ & Bát Tràng gifts',
              timing: 'Months 8–10',
              qtySpec: '1 Package',
              unitCost: '280.000.000 ₫',
              total: '280.000.000 ₫',
            },
          ],
        },
        {
          id: 'p3-trend-jacking',
          label: 'Trend-Jacking & KOCs',
          amountVnd: 156000000,
          amountDisplay: '156.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: '"Từ Xôi Cốm Vỉa Hè Đến Heritage Cup" + 24 North/South lifestyle & family KOCs',
              timing: 'Months 8–12',
              qtySpec: '24 KOCs',
              unitCost: '6.500.000 ₫',
              total: '156.000.000 ₫',
            },
          ],
        },
        {
          id: 'p3-paid-social',
          label: 'Paid Social Amplify',
          amountVnd: 290000000,
          amountDisplay: '290.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'TikTok Spark Ads boosting #TrangTienTrungThu & Heritage Cup check-ins (4.5M imp.)',
              timing: 'Months 8–12',
              qtySpec: '4,500 CPM',
              unitCost: '45.000 ₫',
              total: '202.500.000 ₫',
            },
            {
              item: 'FB & IG Reels retargeting 2/9 & Autumn Cốm engagers 19:00–21:30 (3.5M imp.)',
              timing: 'Months 8–12',
              qtySpec: '3,500 CPM',
              unitCost: '25.000 ₫',
              total: '87.500.000 ₫',
            },
          ],
        },
        {
          id: 'p3-owned-social',
          label: 'Owned Content (5 Mo.)',
          amountVnd: 90000000,
          amountDisplay: '90.000.000 ₫',
          categoryType: 'ATL',
          details: [
            {
              item: 'Always-on content & community mgmt across FB, TikTok, Threads & IG (60–75 posts)',
              timing: 'Months 8–12',
              qtySpec: '5 Months',
              unitCost: '18.000.000 ₫',
              total: '90.000.000 ₫',
            },
          ],
        },
        {
          id: 'p3-receipt-posm',
          label: 'WinMart Receipt & POSM',
          amountVnd: 546000000,
          amountDisplay: '546.000.000 ₫',
          categoryType: 'BTL',
          details: [
            {
              item: 'WinMart Evening Receipt Voucher & 450g Combo (25,000 × 10k₫ + 80M POS integration)',
              timing: '16:30–19:30 (M8–12)',
              qtySpec: '1 Package',
              unitCost: '330.000.000 ₫',
              total: '330.000.000 ₫',
            },
            {
              item: 'Mid-Autumn & dinner-combo freezer wobblers, decals & hangers at 180 WinMart outlets',
              timing: 'Months 8–12',
              qtySpec: '180 Outlets',
              unitCost: '1.200.000 ₫',
              total: '216.000.000 ₫',
            },
          ],
        },
        {
          id: 'p3-contingency',
          label: 'Q3–Q4 Contingency',
          amountVnd: 85000000,
          amountDisplay: '85.000.000 ₫',
          categoryType: 'CONTINGENCY',
          isReserve: true,
          details: [
            {
              item: '2/9 Ba Đình event permitting, Mid-Autumn prize shipping & Q4 POSM/voucher top-up (~5.0%)',
              timing: 'Months 8–12',
              qtySpec: '1 Package',
              unitCost: '85.000.000 ₫',
              total: '85.000.000 ₫',
            },
          ],
        },
      ],
    },
    {
      id: 'ops-support',
      group: 'ops',
      headerTitle: 'Ops, R&D & Logistics',
      headerSubtitle: 'M1–M12 · Non-MKT Support',
      activityHeaderLabel: 'Expenses',
      amountHeaderLabel: 'Budget',
      shareOfTotal: '23.47%',
      subtotalDisplay: '2.310.000.000 ₫',
      footerMeta: 'P1 991.1M · P2 635.8M · P3 683.1M',
      rows: [
        {
          id: 'ops-rnd',
          label: 'R&D & Prototyping',
          amountVnd: 200000000,
          amountDisplay: '200.000.000 ₫',
          categoryType: 'OPS',
          details: [
            {
              item: 'Pilot batching, overrun & reduced-sugar formulation for 4 regional flavors',
              timing: 'Pre-Launch (M1)',
              qtySpec: '4 Flavors',
              unitCost: '35.000.000 ₫',
              total: '140.000.000 ₫',
            },
            {
              item: 'Structural die-lines & thermal barrier prototyping (450g tub, cup & stick box)',
              timing: 'Pre-Launch (M1)',
              qtySpec: '1 Package',
              unitCost: '60.000.000 ₫',
              total: '60.000.000 ₫',
            },
          ],
        },
        {
          id: 'ops-testing',
          label: 'Lab Testing & Taste',
          amountVnd: 100000000,
          amountDisplay: '100.000.000 ₫',
          categoryType: 'OPS',
          details: [
            {
              item: 'Accredited lab safety, nutrition & packaging tests (12 SKUs + 3 contact tests)',
              timing: 'Pre-Launch (M1)',
              qtySpec: '15 SKU / Tests',
              unitCost: '3.400.000 ₫',
              total: '51.000.000 ₫',
            },
            {
              item: 'Accelerated -18°C freeze-thaw stability + 200-pax HN & HCMC blind-taste panel',
              timing: 'Pre-Launch (M1)',
              qtySpec: '1 Package',
              unitCost: '49.000.000 ₫',
              total: '49.000.000 ₫',
            },
          ],
        },
        {
          id: 'ops-logistics',
          label: 'Cold-Chain Logistics',
          amountVnd: 1200000000,
          amountDisplay: '1.200.000.000 ₫',
          categoryType: 'OPS',
          details: [
            {
              item: 'North–South -20°C reefer linehaul (Hanoi plant <-> HCMC / Da Nang DCs)',
              timing: 'Months 1–12',
              qtySpec: '36 Trunk Trips',
              unitCost: '12.000.000 ₫',
              total: '432.000.000 ₫',
            },
            {
              item: 'Last-mile 1.5T–2.5T reefer trucks supplying 410+ WinMart/WM+ & flagship stores',
              timing: 'Months 1–12',
              qtySpec: '24 Truck-Mo.',
              unitCost: '25.000.000 ₫',
              total: '600.000.000 ₫',
            },
            {
              item: '3PL overflow -20°C cold warehouse pallet storage + 1% cargo transit insurance',
              timing: 'Months 1–12',
              qtySpec: '12 Months',
              unitCost: '14.000.000 ₫',
              total: '168.000.000 ₫',
            },
          ],
        },
        {
          id: 'ops-facility',
          label: 'Facility & Freezers',
          amountVnd: 450000000,
          amountDisplay: '450.000.000 ₫',
          categoryType: 'OPS',
          details: [
            {
              item: 'Extrusion/filling nozzle tooling & 450g tub-filler calibration',
              timing: 'Pre-Launch (M1)',
              qtySpec: '1 Package',
              unitCost: '150.000.000 ₫',
              total: '150.000.000 ₫',
            },
            {
              item: 'Incremental blast-freezer (-25°C) & holding cold-room electricity/utilities',
              timing: 'Months 1–12',
              qtySpec: '12 Months',
              unitCost: '15.000.000 ₫',
              total: '180.000.000 ₫',
            },
            {
              item: 'Refurbishing/branding 60 dedicated WinMart chest freezers + cart dry-ice utilities',
              timing: 'Months 1–12',
              qtySpec: '3 Packages',
              unitCost: '40.000.000 ₫',
              total: '120.000.000 ₫',
            },
          ],
        },
        {
          id: 'ops-legal',
          label: 'Legal & Compliance',
          amountVnd: 150000000,
          amountDisplay: '150.000.000 ₫',
          categoryType: 'OPS',
          details: [
            {
              item: 'Product self-declaration (TCCS), Vietnamese nutrition labels & Sở ATTP filings',
              timing: 'Pre-Launch (M1)',
              qtySpec: '12 SKUs',
              unitCost: '4.500.000 ₫',
              total: '54.000.000 ₫',
            },
            {
              item: 'NOIP trademark filing + Sở Công Thương promotional filings (3 waves)',
              timing: 'Months 1–12',
              qtySpec: '3 Waves',
              unitCost: '12.000.000 ₫',
              total: '36.000.000 ₫',
            },
            {
              item: 'Municipal public-space & mobile hygiene permits for 30/4 & 2/9 pop-up carts',
              timing: 'Months 4 & 8',
              qtySpec: '2 Waves',
              unitCost: '30.000.000 ₫',
              total: '60.000.000 ₫',
            },
          ],
        },
        {
          id: 'ops-risk',
          label: '10% Ops Risk Reserve',
          amountVnd: 210000000,
          amountDisplay: '210.000.000 ₫',
          categoryType: 'RESERVE',
          isReserve: true,
          details: [
            {
              item: '10.0% reserve on 2.10B₫ Ops subtotal covering cold-chain disruption, agricultural volatility (cốm/mango/avocado) & permitting',
              timing: 'Months 1–12',
              qtySpec: '10% Reserve',
              unitCost: '2.100.000.000 ₫',
              total: '210.000.000 ₫',
            },
          ],
        },
      ],
    },
  ] satisfies BudgetAllocationColumn[],
};

export const SLIDE_19_REFERENCES: string[] = [
  'Advertising Vietnam. (n.d.). Kem Tràng Tiền và 67 năm “làm mát” tuổi thơ thủ đô: Cuộc lột xác thị giác bằng loạt bao bì mới đậm chất hoài cổ của Hà Nội xưa. https://advertisingvietnam.com/article/kem-trang-tien-va-67-nam-lam-mat-tuoi-tho-thu-do-cuoc-lot-xac-thi-giac-bang-loat-bao-bi-moi-dam-chat-hoai-co-cua-ha-noi-xua-l26918',
  'ACCESSTRADE. (n.d.). Booking KOC – Đại sứ thương hiệu và tiếp thị liên kết. https://biz.accesstrade.vn/product/booking-koc/',
  'Booking PR. (n.d.). Báo giá dịch vụ PR. https://bookingpr.vn/bao-gia',
  'ColorMedia. (n.d.). Báo giá TVC quảng cáo 2026: Chi phí sản xuất TVC từ A đến Z. https://colormedia.vn/bao-gia-tvc-quang-cao-2026-chi-phi-san-xuat-tvc-tu-a-den-z--34251718',
  'DeeDee Studio. (n.d.). Services. https://deedeestudio.net/service/',
  'Euromonitor International. (2025). Ice cream in Vietnam. https://www.euromonitor.com/ice-cream-in-vietnam/report',
  'Fong, N. M., Fang, Z., & Luo, X. (2015). Geo-conquesting: Competitive locational targeting of mobile promotions. Journal of Marketing Research, 52(5), 726–735. https://doi.org/10.1509/jmr.14.0229',
  'G2B. (n.d.). Quảng cáo LED. https://g2b.com.vn/quang-cao-led',
  'Kem Tràng Tiền. (n.d.). Kem Tràng Tiền: Since 1958. https://kemtrangtien.vn/',
  'Ken Research. (2025). Vietnam ice cream market outlook to 2030. https://www.kenresearch.com/industry-reports/vietnam-ice-cream-market',
  'Kotler, P., Keller, K. L., & Chernev, A. (2022). Marketing management (16th ed.). Pearson. https://www.pearson.com/en-us/subject-catalog/p/marketing-management/P200000003329',
  'LDH Media. (n.d.). Giá sản xuất video TikTok bán hàng. https://ldhmedia.com/tin-tuc/gia-san-xuat-video-tiktok-ban-hang',
  'Li, C., Luo, X., Zhang, C., & Wang, X. (2017). Sunny, rainy, and cloudy with a chance of mobile promotion effectiveness. Marketing Science, 36(5), 762–779. https://doi.org/10.1287/mksc.2017.1044',
  'Marketing Chiến Lược. (n.d.). Chiến dịch tái định vị thương hiệu cho Kem Tràng Tiền. https://www.marketingchienluoc.com/strategy/210-chi%E1%BA%BFn-l%C6%B0%E1%BB%A3c-doanh-nghi%E1%BB%87p/35457-t%C3%A1i-%C4%91%E1%BB%8Bnh-v%E1%BB%8B-th%C6%B0%C6%A1ng-hi%E1%BB%87u-cho-kem-tr%C3%A0ng-ti%E1%BB%81n',
  'Mega Digital. (n.d.). Chi phí chạy quảng cáo TikTok có cao không? Có nên đầu tư? https://megadigital.ai/vi/blog/chi-phi-chay-quang-cao-tiktok/',
  'Mondelēz International. (2024). 2024 State of Snacking: Vietnam. https://images2.thanhnien.vn/528068263637045248/2025/9/25/mdlz-2024-state-of-snacking-vietnam-report-17587665627941425692614.pdf',
  'Mondelēz International. (2025). 2024 State of Snacking survey: Global consumers see snacking as a way to connect and share with loved ones. https://ir.mondelezinternational.com/node/29341/pdf',
  'Mộc Thiên Hòa. (n.d.). Dự án Kem Tràng Tiền. https://mocthienhoa.net/project/du-an-kem-trang-tien/',
  'Ori Agency. (n.d.). Bảng giá chạy quảng cáo trên Facebook. https://oriagency.vn/bang-gia-chay-quang-cao-tren-facebook/',
  'Q&Me. (2025). Xu hướng cửa hàng bán lẻ hiện đại (Modern Trade) tại Việt Nam năm 2025. Asia Plus Inc. https://qandme.net/vi/baibaocao/xu-huong-cua-hang-ban-le-hien-dai-tai-viet-nam-2025.html',
  'Quảng Cáo Ngoài Trời. (n.d.). Cập nhật báo giá quảng cáo ngoài trời mới nhất. https://quangcaongoaitroi.com/cap-nhat-bao-gia-quang-cao-ngoai-troi-moi-nhat/',
  'Quảng Cáo Sáng Tạo Việt. (n.d.). Setup quầy kệ bảng chỉ dẫn POSM. https://quangcaosangtaoviet.vn/setup-quay-ke-bang-chi-dan-posm/',
  'REVU Việt Nam. (n.d.). Dịch vụ booking KOL – REVU Việt Nam. https://blog.vn.revu.net/dich-vu/revu-dich-vu-booking-kol-viet-nam/',
  'SEONGON. (n.d.). Chi phí quảng cáo trên YouTube 1 tháng. https://seongon.com/blog/digital-marketing/chi-phi-quang-cao-tren-youtube-1-thang.html',
  'Tang, X., & Zhang, Y. (2026). The scarcer, the more eager to buy? How does the scarcity of blind box products affect impulse purchase intention. Journal of Retailing and Consumer Services, 89, Article 104567. https://doi.org/10.1016/j.jretconser.2025.104567',
  'The Report Cubes. (2026). Vietnam ice cream market report and forecast 2026–2034. https://www.thereportcubes.com/report-store/vietnam-ice-cream-market',
  'Thiên An Production. (n.d.). Sản xuất POSM. https://thienanproduction.vn/san-xuat-posm.html',
  'We Are FPDB. (n.d.). Heritage within the heritage | Trang Tien Ice Cream. https://wearefpdb.com/fpdb-creative/work/heritage-within-the-heritage-trang-tien-ice-cream',
  'Webster, F. E., & Wind, Y. (1972). A general model for understanding organizational buying behavior. Journal of Marketing, 36(2), 12–19. https://doi.org/10.1177/002224297203600204',
];









