export interface EditionSpecialitySpec {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  description: string;
  targetPos: { x: number; y: number };
  labelPos: { x: number; y: number };
  mobileLabelPos: { x: number; y: number };
  progressRange: [number, number];
  showFocusRing?: boolean;
  accentColor?: string;
}

export interface ZyntraEditionTheme {
  accent: string;
  secondary: string;
  glow: string;
  surface: string;
  border: string;
  text: string;
  summaryText: string;
  pointerStroke: string;
}

export interface ZyntraEditionConfig {
  id: 'original' | 'blackout' | 'threadrush';
  numberLabel: string;
  productName: string;
  editionName: string;
  flavourConcept: string;
  videoSrc: string;
  posterSrc: string;
  durationSeconds: number;
  theme: ZyntraEditionTheme;
  specialities: EditionSpecialitySpec[];
  finalHero: {
    progressStart: number;
    kicker: string;
    heading: string;
    subhead: string;
    ctaLabel: string;
    ctaTargetId: string;
  };
}

export const ZYNTRA_EDITIONS: ZyntraEditionConfig[] = [
  {
    id: 'original',
    numberLabel: '01 / ORIGINAL',
    productName: 'ZYNTRA',
    editionName: 'ORIGINAL',
    flavourConcept: 'Electric Violet Cyber Energy',
    videoSrc: '/cinematic-videos/zyntra-hero.mp4',
    posterSrc: '/cinematic-videos/zyntra-hero-poster.jpg',
    durationSeconds: 15.0,
    theme: {
      accent: '#a78bfa',
      secondary: '#60a5fa',
      glow: 'rgba(139, 92, 246, 0.16)',
      surface: 'rgba(8, 7, 16, 0.78)',
      border: 'rgba(167, 139, 250, 0.35)',
      text: '#ffffff',
      summaryText: '#c4b5fd',
      pointerStroke: '#a78bfa',
    },
    specialities: [
      {
        id: 'caffeine',
        indexLabel: '01 / STIMULANT',
        title: 'CAFFEINE',
        summary: 'Caffeine — [verified caffeine amount]',
        description: 'Suspended core energy calibrated for high-focus intensity.',
        targetPos: { x: 50, y: 50 },
        labelPos: { x: 16, y: 26 },
        mobileLabelPos: { x: 8, y: 18 },
        progressRange: [0.58, 0.70],
        showFocusRing: false,
      },
      {
        id: 'taurine',
        indexLabel: '02 / AMINO MATRIX',
        title: 'TAURINE',
        summary: 'Taurine — [verified taurine information]',
        description: 'Branched amino structure integrated within the violet surge.',
        targetPos: { x: 34, y: 52 },
        labelPos: { x: 14, y: 72 },
        mobileLabelPos: { x: 8, y: 74 },
        progressRange: [0.70, 0.79],
        showFocusRing: false,
      },
      {
        id: 'b-vitamins',
        indexLabel: '03 / MICRONUTRIENTS',
        title: 'B VITAMINS',
        summary: 'B Vitamins — [verified vitamin information]',
        description: 'Circular micronutrient formation surrounding the central orb.',
        targetPos: { x: 46, y: 54 },
        labelPos: { x: 72, y: 24 },
        mobileLabelPos: { x: 52, y: 20 },
        progressRange: [0.79, 0.87],
        showFocusRing: true,
      },
      {
        id: 'sugar-calories',
        indexLabel: '04 / NUTRITION',
        title: 'SUGAR & CALORIES',
        summary: 'Sugar & Calories — [verified nutritional information]',
        description: 'Clean energy balance anchored to the lower liquid stream.',
        targetPos: { x: 26, y: 78 },
        labelPos: { x: 64, y: 72 },
        mobileLabelPos: { x: 48, y: 76 },
        progressRange: [0.87, 0.935],
        showFocusRing: false,
      },
    ],
    finalHero: {
      progressStart: 0.935,
      kicker: 'EDITION 01 / ORIGINAL',
      heading: 'ZYNTRA',
      subhead: 'FRACTURE THE ORDINARY',
      ctaLabel: 'NEXT: BLACKOUT',
      ctaTargetId: 'zyntra-edition-blackout',
    },
  },
  {
    id: 'blackout',
    numberLabel: '02 / BLACKOUT',
    productName: 'ZYNTRA',
    editionName: 'BLACKOUT',
    flavourConcept: 'Blackcurrant + Dark Grape',
    videoSrc: '/cinematic-videos/zyntra-blackout.mp4',
    posterSrc: '/cinematic-videos/zyntra-blackout-poster.jpg',
    durationSeconds: 15.0,
    theme: {
      accent: '#d4d4d8',
      secondary: '#9333ea',
      glow: 'rgba(161, 161, 170, 0.11)',
      surface: 'rgba(12, 12, 15, 0.84)',
      border: 'rgba(147, 51, 234, 0.34)',
      text: '#e4e4e7',
      summaryText: '#d8b4fe',
      pointerStroke: '#a855f7',
    },
    specialities: [
      {
        id: 'blackcurrant',
        indexLabel: '01 / FLAVOUR PROFILE',
        title: 'BLACKCURRANT',
        summary: 'Blackcurrant — [verified flavour extract]',
        description: 'Deep dark-berry character suspended in the metallic surge.',
        targetPos: { x: 72, y: 55 },
        labelPos: { x: 66, y: 20 },
        mobileLabelPos: { x: 48, y: 18 },
        progressRange: [0.60, 0.69],
        showFocusRing: false,
      },
      {
        id: 'dark-grape',
        indexLabel: '02 / SECONDARY NOTE',
        title: 'DARK GRAPE',
        summary: 'Dark Grape — [verified flavour profile]',
        description: 'Rich dark-grape ribbon arcing across the matte-black shell.',
        targetPos: { x: 24, y: 64 },
        labelPos: { x: 10, y: 24 },
        mobileLabelPos: { x: 8, y: 18 },
        progressRange: [0.69, 0.78],
        showFocusRing: false,
      },
      {
        id: 'caffeine',
        indexLabel: '03 / STIMULANT',
        title: 'CAFFEINE',
        summary: 'Caffeine — [verified caffeine amount]',
        description: 'Precision energy crest suspended in the upper liquid arc.',
        targetPos: { x: 68, y: 24 },
        labelPos: { x: 66, y: 52 },
        mobileLabelPos: { x: 48, y: 74 },
        progressRange: [0.78, 0.85],
        showFocusRing: false,
      },
      {
        id: 'b-vitamins',
        indexLabel: '04 / MICRONUTRIENTS',
        title: 'B VITAMINS',
        summary: 'B Vitamins — [verified vitamin information]',
        description: 'Coordinated micronutrient spiral orbiting the gunmetal base.',
        targetPos: { x: 22, y: 76 },
        labelPos: { x: 10, y: 42 },
        mobileLabelPos: { x: 8, y: 70 },
        progressRange: [0.85, 0.92],
        showFocusRing: true,
      },
    ],
    finalHero: {
      progressStart: 0.92,
      kicker: 'EDITION 02 / BLACKCURRANT + DARK GRAPE',
      heading: 'BLACKOUT',
      subhead: 'MATTE BLACK · SILVER · DARK GRAPE',
      ctaLabel: 'NEXT: THREADRUSH',
      ctaTargetId: 'zyntra-edition-threadrush',
    },
  },
  {
    id: 'threadrush',
    numberLabel: '03 / THREADRUSH',
    productName: 'ZYNTRA',
    editionName: 'THREADRUSH',
    flavourConcept: 'Wild Cherry + Blue Raspberry',
    videoSrc: '/cinematic-videos/zyntra-threadrush.mp4',
    posterSrc: '/cinematic-videos/zyntra-threadrush-poster.jpg',
    durationSeconds: 15.0,
    theme: {
      accent: '#3b82f6',
      secondary: '#ef4444',
      glow: 'rgba(59, 130, 246, 0.16)',
      surface: 'rgba(8, 10, 18, 0.82)',
      border: 'rgba(59, 130, 246, 0.38)',
      text: '#f8fafc',
      summaryText: '#93c5fd',
      pointerStroke: '#ef4444',
    },
    specialities: [
      {
        id: 'wild-cherry',
        indexLabel: '01 / PRIMARY FRUIT',
        title: 'WILD CHERRY',
        summary: 'Wild Cherry — [verified cherry flavour profile]',
        description: 'Bold racing-red cherry essence suspended in the primary splash.',
        targetPos: { x: 54, y: 52 },
        labelPos: { x: 10, y: 22 },
        mobileLabelPos: { x: 6, y: 18 },
        progressRange: [0.65, 0.76],
        showFocusRing: false,
        accentColor: '#ef4444',
      },
      {
        id: 'blue-raspberry',
        indexLabel: '02 / ELECTRIC COUNTERPOINT',
        title: 'BLUE RASPBERRY',
        summary: 'Blue Raspberry — [verified raspberry flavour profile]',
        description: 'Electric-blue raspberry burst balanced against metallic silver.',
        targetPos: { x: 50, y: 52 },
        labelPos: { x: 10, y: 24 },
        mobileLabelPos: { x: 6, y: 20 },
        progressRange: [0.76, 0.85],
        showFocusRing: true,
        accentColor: '#3b82f6',
      },
      {
        id: 'caffeine',
        indexLabel: '03 / STIMULANT',
        title: 'CAFFEINE',
        summary: 'Caffeine — [verified caffeine amount]',
        description: 'High-velocity stimulant formulated for sustained focus.',
        targetPos: { x: 22, y: 34 },
        labelPos: { x: 10, y: 64 },
        mobileLabelPos: { x: 6, y: 70 },
        progressRange: [0.85, 0.90],
        showFocusRing: false,
        accentColor: '#e4e4e7',
      },
      {
        id: 'b-vitamins',
        indexLabel: '04 / MICRONUTRIENTS',
        title: 'B VITAMINS',
        summary: 'B Vitamins — [verified vitamin information]',
        description: 'Dual red-blue micronutrient wave surrounding the Threadrush core.',
        targetPos: { x: 34, y: 62 },
        labelPos: { x: 10, y: 24 },
        mobileLabelPos: { x: 6, y: 18 },
        progressRange: [0.90, 0.94],
        showFocusRing: false,
        accentColor: '#f43f5e',
      },
    ],
    finalHero: {
      progressStart: 0.94,
      kicker: 'EDITION 03 / WILD CHERRY + BLUE RASPBERRY',
      heading: 'THREADRUSH',
      subhead: 'RACING RED · ELECTRIC BLUE · SILVER',
      ctaLabel: 'RETURN TO ORIGINAL',
      ctaTargetId: 'zyntra-edition-original',
    },
  },
];

