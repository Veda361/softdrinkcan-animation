import type { FlavourConfig } from '../schema';

export const ultraPeachyKeen: FlavourConfig = {
  id: 'ultra-peachy-keen',
  name: 'Ultra Peachy Keen',
  tagline: 'Sun-ripened peach energy with zero sugar.',
  edition: 'Ultra Series',
  assets: {
    canGlb: '/models/can-ultra-peachy-keen.glb',
    propsGlb: '/models/props-ultra-peachy-keen.glb',
  },
  materials: {
    canFinish: 'matte-textured',
    baseColor: '#f6a87c',
    metalness: 0.58,
    roughness: 0.42,
    clearcoat: 0.25,
    clawAccentColor: '#fff1e6',
    clawEmissiveIntensity: 0.35,
    condensationIntensity: 0.75,
  },
  environment: {
    hdriIntensity: 1.2,
    backgroundColor: '#120906',
    fogColor: '#120906',
    fogDensity: 0.055,
    lights: {
      key: { color: '#ffedd5', intensity: 3.0, position: [2.6, 2.8, 3.0] },
      rimLeft: { color: '#fb923c', intensity: 3.6, position: [-3.0, 1.4, -2.0] },
      rimRight: { color: '#fda4af', intensity: 2.2, position: [2.8, 1.2, -2.2] },
      ambientFill: { color: '#fed7aa', intensity: 0.4 },
    },
    backdropAccentColor: '#f97316',
  },
  motion: {
    idleFloatY: 0.05,
    idleRotationSpeed: 0.25,
    enterDuration: 1.0,
    enterEase: 'power3.out',
    heroRotationOffset: [0.08, -0.25, -0.05],
  },
  ui: {
    primaryColor: '#fb923c',
    secondaryColor: '#fdba74',
    textColor: '#fff7ed',
    badgeText: 'ZERO SUGAR',
    nutritionHighlights: [
      { label: 'Calories', value: '10' },
      { label: 'Sugar', value: '0g' },
      { label: 'Caffeine', value: '150mg' },
    ],
  },
};
