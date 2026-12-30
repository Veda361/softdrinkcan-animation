import type { FlavourConfig } from '../schema';

export const zeroUltra: FlavourConfig = {
  id: 'ultra-white',
  name: 'Ultra White',
  tagline: 'Crisp citrus in a brushed silver-white finish.',
  edition: 'Concept Edition',
  assets: {
    canGlb: '/models/monster-master-can.glb',
    textures: {
      albedo: '/textures/flavours/ultra_white/label_albedo.webp',
      metallicRoughness: '/textures/flavours/ultra_white/label_metallic_roughness.webp',
      normal: '/textures/flavours/ultra_white/label_normal.webp',
      clawAlbedo: '/textures/flavours/ultra_white/claw_albedo.webp',
    },
  },
  materials: {
    canFinish: 'condensation-heavy',
    baseColor: '#ced6e0',
    metalness: 0.52,
    roughness: 0.38,
    clearcoat: 0.35,
    clawAccentColor: '#a3aebc',
    clawEmissiveIntensity: 0.0,
    condensationIntensity: 0.25,
  },
  environment: {
    hdriIntensity: 1.0,
    backgroundColor: '#07090d',
    fogColor: '#07090d',
    fogDensity: 0.06,
    lights: {
      key: { color: '#f8fafc', intensity: 2.1, position: [2.4, 3.2, 3.0] },
      rimLeft: { color: '#7dd3fc', intensity: 2.6, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#e2e8f0', intensity: 1.9, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#cbd5e1', intensity: 0.32 },
    },
    backdropAccentColor: '#38bdf8',
  },
  motion: {
    idleFloatY: 0.04,
    idleRotationSpeed: 0.22,
    enterDuration: 0.9,
    enterEase: 'power3.out',
    heroRotationOffset: [0.05, -0.22, 0.03],
  },
  ui: {
    primaryColor: '#e2e8f0',
    secondaryColor: '#38bdf8',
    textColor: '#f8fafc',
    badgeText: 'CONCEPT EDITION',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Silver' },
      { label: 'Series', value: 'Ultra' },
    ],
  },
};
