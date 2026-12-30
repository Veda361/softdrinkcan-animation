export interface SpecialityAnnotationSpec {
  id: 'caffeine' | 'taurine' | 'b-vitamins' | 'sugar-calories';
  indexLabel: string;
  title: string;
  summary: string;
  description: string;
  /** Percentage coordinates (0..100) within the 16:9 video frame */
  targetPos: { x: number; y: number };
  /** Percentage coordinates (0..100) for the label anchor on desktop */
  labelPos: { x: number; y: number };
  /** Percentage coordinates (0..100) for the label anchor on mobile */
  mobileLabelPos: { x: number; y: number };
  /** Unified ScrollTrigger progress window [start, end] within 0..1 */
  progressRange: [number, number];
  /** Whether to show the animated focus ring around the droplet formation */
  showFocusRing?: boolean;
}

export interface ZyntraProductConfig {
  brand: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  durationSeconds: number;
  specialities: SpecialityAnnotationSpec[];
  finalHero: {
    progressStart: number;
    kicker: string;
    heading: string;
    ctaLabel: string;
    ctaTargetId: string;
  };
}

export const ZYNTRA_PRODUCT_CONFIG: ZyntraProductConfig = {
  brand: 'ZYNTRA',
  subtitle: 'FRACTURE THE ORDINARY',
  videoSrc: '/cinematic-videos/zyntra-hero.mp4',
  posterSrc: '/cinematic-videos/zyntra-hero-poster.jpg',
  durationSeconds: 15.0,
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
    kicker: 'LIMITED CYBER EDITION',
    heading: 'ZYNTRA',
    ctaLabel: 'EXPLORE ZYNTRA',
    ctaTargetId: 'cinematic-video-showcase',
  },
};

