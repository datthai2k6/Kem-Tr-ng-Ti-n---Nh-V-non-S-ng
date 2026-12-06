import {
  SLIDE_0_COVER_DATA,
  SLIDE_1_DATA,
  SLIDE_2_DATA,
  SLIDE_3_DATA,
  SLIDE_7_DATA,
  SLIDE_8_DATA,
  SLIDE_10_DATA,
  SLIDE_11_DATA,
  SLIDE_12_DATA,
  SLIDE_13_DATA,
  SLIDE_14_DATA,
  SLIDE_15_DATA,
  SLIDE_16_DATA,
  SLIDE_17_DATA,
} from './deckData';

export type FilmSceneId =
  | 'scene-1'
  | 'scene-2'
  | 'scene-3'
  | 'scene-4'
  | 'scene-5'
  | 'scene-6';

export type FilmThemePolarity = 'emerald' | 'ivory';

export interface FilmSceneSpec {
  index: number;
  id: FilmSceneId;
  chapterCode: string;
  shortTitle: string;
  headline: string;
  startSec: number;
  endSec: number;
  fallbackDurationSec: number;
  polarity: FilmThemePolarity;
  voLeadDelaySec: number;
  /** Clean accented Vietnamese-English text used for both subtitles and Gemini TTS text. */
  voiceoverScript: string;
  /** Phonetic pronunciation + delivery cues sent in speechMetadata.style alongside native text. */
  phoneticStyleHint: string;
}

export const EXECUTIVE_FILM_DURATION_SEC = 80;
export const TITLE_INTRO_DURATION_MS = 1000;
export const POST_SPEECH_PAUSE_MS = 700;

export const BGM_AUDIO_SRC =
  '/assets/aistudio/B_o_D_t_M_y_Tr_i_nh_ng_l__giao_h__ng_-_Vietnamese_Folk_Orchestral_8f277d16.mp3';

export const FILM_SCENES: FilmSceneSpec[] = [
  {
    index: 0,
    id: 'scene-1',
    chapterCode: '01',
    shortTitle: 'Market & 1958 Legacy',
    headline: 'Slowing Market Growth Turns Every Shelf Competitive',
    startSec: 0,
    endSec: 12,
    fallbackDurationSec: 11.5,
    polarity: 'emerald',
    voLeadDelaySec: 0.35,
    voiceoverScript:
      "In a slowing $276M ice cream market where rising competition squeezes every freezer shelf, Kem Tràng Tiền's 1958 heritage must evolve.",
    phoneticStyleHint:
      'Closing executive keynote synthesis tone. Natural English with authentic Vietnamese diction: Kem Tràng Tiền ("Kem Trahng Tee-en").',
  },
  {
    index: 1,
    id: 'scene-2',
    chapterCode: '02',
    shortTitle: 'Audit & Challenge',
    headline: 'Why Iconic Nostalgia Needed a Modern Pivot',
    startSec: 12,
    endSec: 25,
    fallbackDurationSec: 12.0,
    polarity: 'ivory',
    voLeadDelaySec: 0.3,
    voiceoverScript:
      'Market share slipped from 4.3% to 3.6% as intensifying rivals, flagship closure, and Modern Trade gaps tested brand loyalty.',
    phoneticStyleHint:
      'Analytical, weighted executive tone emphasizing numeric contrast between 4.3 percent and 3.6 percent.',
  },
  {
    index: 2,
    id: 'scene-3',
    chapterCode: '03',
    shortTitle: 'Nhã Vị Non Sông',
    headline: 'Nhã Vị Non Sông · 4 Regional Signatures',
    startSec: 25,
    endSec: 41,
    fallbackDurationSec: 15.0,
    polarity: 'emerald',
    voLeadDelaySec: 0.3,
    voiceoverScript:
      'Our answer is Nhã Vị Non Sông—uniting a denser, reduced-sugar base with Cốm Làng Vòng, Dừa Nếp Cẩm Điện Biên, Bơ Đắk Lắk, and Xoài Cát Hòa Lộc.',
    phoneticStyleHint:
      'Crisp luxury diction; pronounce Nhã Vị Non Sông (Nyah Vee Non Song) and regional ingredients naturally.',
  },
  {
    index: 3,
    id: 'scene-4',
    chapterCode: '04',
    shortTitle: 'STP & Positioning',
    headline: 'From Occasional Souvenir to Everyday Heritage Ritual',
    startSec: 41,
    endSec: 54,
    fallbackDurationSec: 12.5,
    polarity: 'ivory',
    voLeadDelaySec: 0.3,
    voiceoverScript:
      'Focused on Urban Heritage Sweet-Lovers aged 18 to 35, we turn Kem Tràng Tiền from a rare souvenir into a daily ritual at 410-plus WinMart stores.',
    phoneticStyleHint:
      'Warm brand strategist cadence; Kem Tràng Tiền (Kem Trahng Tee-en).',
  },
  {
    index: 4,
    id: 'scene-5',
    chapterCode: '05',
    shortTitle: 'IMC & Investment',
    headline: 'Big Idea: “Nét Xưa trong vị mới”',
    startSec: 54,
    endSec: 67,
    fallbackDurationSec: 12.5,
    polarity: 'emerald',
    voLeadDelaySec: 0.3,
    voiceoverScript:
      "Guided by 'Nét Xưa trong vị mới,' Tết, Summer, and Mid-Autumn activations align 7.53 billion dong in IMC with 2.31 billion in operations.",
    phoneticStyleHint:
      'Confident financial pacing; Nét Xưa trong vị mới ("Net Sua Trong Vee Moy"), Tết ("Tet").',
  },
  {
    index: 5,
    id: 'scene-6',
    chapterCode: '06',
    shortTitle: 'Executive Summary',
    headline: 'Full Strategic Blueprint',
    startSec: 67,
    endSec: 80,
    fallbackDurationSec: 13.0,
    polarity: 'ivory',
    voLeadDelaySec: 0.35,
    voiceoverScript:
      'Giữ trọn phong vị, lưu giữ hồn di sản. Nhã Vị Non Sông transforms seventy years of craft into competitive strength across Vietnam.',
    phoneticStyleHint:
      'Poetic yet authoritative closing cadence; Giữ trọn phong vị, lưu giữ hồn di sản ("Zuh Tron Phong Vee, Loo Zuh Hon Zee Sahn"), Nhã Vị Non Sông ("Nyah Vee Non Song").',
  },
];

export const SCENE2_EDITORIAL_REVIEWS = [
  {
    id: 'review-wait',
    rating: 2,
    badge: '2★ · Unattended Counter',
    source: 'Google Maps · Hanoi',
    quote:
      '“Counter left unattended while lines built up—visitors turned away empty-handed.”',
  },
  {
    id: 'review-service',
    rating: 1,
    badge: '1★ · Staff Attitude',
    source: 'Google Maps · Flagship',
    quote:
      '“Harsh staff attitude at checkout undermined the iconic 1958 nostalgia.”',
  },
];

export const FILM_ASSETS = {
  cover: SLIDE_0_COVER_DATA,
  greenLogoSrc: '/assets/aistudio/logo-green_2cd60355.png',
  whiteLogoSrc: '/assets/aistudio/logo-white_d688393c.png',
  ivoryBgPattern: '/assets/aistudio/image.png_64353272_58149a8b.jpg',
  botanicalBg: SLIDE_0_COVER_DATA.botanicalBgSrc,
  heritage2020Lineup: SLIDE_2_DATA.heritage.packagingImageSrc,
  classicStickSrc: SLIDE_1_DATA.segments.impulse.imageSrc,
  classicSmallTubSrc: SLIDE_2_DATA.coreOfferingsMedia[3].src,
  marketData: SLIDE_1_DATA,
  auditData: SLIDE_3_DATA,
  productData: SLIDE_7_DATA,
  packagingData: SLIDE_8_DATA,
  personaData: SLIDE_10_DATA,
  positioningData: SLIDE_11_DATA,
  strategyData: SLIDE_12_DATA,
  imcOverviewData: SLIDE_13_DATA,
  phase1Data: SLIDE_14_DATA,
  phase2Data: SLIDE_15_DATA,
  phase3Data: SLIDE_16_DATA,
  budgetData: SLIDE_17_DATA,
  sadMascotSrc: '/assets/aistudio/mascot_feel_bu_n_2212b9bb.png',
  happyMascotThinkSrc: '/assets/aistudio/mascot_think_dui_fb79a672.png',
  happyMascotFeelSrc: '/assets/aistudio/mascot_feel_vui_a69707fa.png',
  happyMascotDoSrc: '/assets/aistudio/mascot_do_vui__2__4b38ad8a.png',
  teaPairingsSrc: '/assets/aistudio/Ice_cream_and_tea_served_66e0c50d_db9310c4.png',
};

export function getSceneAtTime(elapsedSec: number): FilmSceneSpec {
  const clamped = Math.max(0, Math.min(EXECUTIVE_FILM_DURATION_SEC, elapsedSec));
  for (let i = FILM_SCENES.length - 1; i >= 0; i -= 1) {
    if (clamped >= FILM_SCENES[i].startSec) {
      return FILM_SCENES[i];
    }
  }
  return FILM_SCENES[0];
}
