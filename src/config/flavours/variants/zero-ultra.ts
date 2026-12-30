import type { FlavourConfig } from '../schema';

export const zeroUltra: FlavourConfig = {
  id: 'zero-ultra',
  name: 'Zero Ultra',
  tagline: 'Crisp citrus, zero sugar, ice-cold precision.',
  edition: 'Ultra Series',
  assets: {
    canGlb: '/models/can-zero-ultra.glb',
    propsGlb: '/models/props-zero-ultra.glb',
  },
  materials: {
    canFinish: 'condensation-heavy',
    baseColor: '#e8ecf2',
    metalness: 0.72,
    roughness: 0.34,
    clearcoat: 0.45,
    clawAccentColor: '#cbd5e1',
    clawEmissiveIntensity: 0.2,
    condensationIntensity: 0.9,
  },
  environment: {
    hdriIntensity: 1.15,
    backgroundColor: '#07090d',
    fogColor: '#07090d',
    fogDensity: 0.06,
    lights: {
      key: { color: '#f8fafc', intensity: 2.8, position: [2.4, 3.2, 3.0] },
      rimLeft: { color: '#7dd3fc', intensity: 3.2, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#e2e8f0', intensity: 2.4, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#cbd5e1', intensity: 0.35 },
    },
    backdropAccentColor: '#38bdf8',
  },
  motion: {
    idleFloatY: 0.04,
    idleRotationSpeed: 0.22,
    enterDuration: 0.95,
    enterEase: 'power3.out',
    heroRotationOffset: [0.05, -0.35, 0.03],
  },
  ui: {
    primaryColor: '#e2e8f0',
    secondaryColor: '#38bdf8',
    textColor: '#f8fafc',
    badgeText: 'ZERO SUGAR',
    nutritionHighlights: [
      { label: 'Calories', value: '10' },
      { label: 'Sugar', value: '0g' },
      { label: 'Caffeine', value: '150mg' },
    ],
  },
};
