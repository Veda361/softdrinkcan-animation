import type { FlavourConfig } from '../schema';

export const ultraFantasyRubyRed: FlavourConfig = {
  id: 'ultra-fantasy-ruby-red',
  name: 'Ultra Fantasy Ruby Red',
  tagline: 'Electric grapefruit punch in a satin-pink finish.',
  edition: 'Ultra Series',
  assets: {
    canGlb: '/models/can-ultra-fantasy-ruby-red.glb',
    propsGlb: '/models/props-ultra-fantasy-ruby-red.glb',
  },
  materials: {
    canFinish: 'satin-gloss',
    baseColor: '#ec4899',
    metalness: 0.55,
    roughness: 0.3,
    clearcoat: 0.6,
    clawAccentColor: '#fdf2f8',
    clawEmissiveIntensity: 0.4,
    condensationIntensity: 0.7,
  },
  environment: {
    hdriIntensity: 1.15,
    backgroundColor: '#14060d',
    fogColor: '#14060d',
    fogDensity: 0.055,
    lights: {
      key: { color: '#fce7f3', intensity: 2.9, position: [2.2, 3.0, 3.2] },
      rimLeft: { color: '#f43f5e', intensity: 3.5, position: [-3.0, 1.6, -2.0] },
      rimRight: { color: '#38bdf8', intensity: 2.1, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#fbcfe8', intensity: 0.35 },
    },
    backdropAccentColor: '#ec4899',
  },
  motion: {
    idleFloatY: 0.045,
    idleRotationSpeed: 0.24,
    enterDuration: 0.9,
    enterEase: 'power4.out',
    heroRotationOffset: [0.04, -0.3, 0.04],
  },
  ui: {
    primaryColor: '#ec4899',
    secondaryColor: '#f43f5e',
    textColor: '#fdf2f8',
    badgeText: 'ZERO SUGAR',
    nutritionHighlights: [
      { label: 'Calories', value: '10' },
      { label: 'Sugar', value: '0g' },
      { label: 'Caffeine', value: '150mg' },
    ],
  },
};
