import type { FlavourConfig } from '../schema';

export const zeroUltra: FlavourConfig = {
  id: 'ultra-white',
  name: 'Ultra White',
  tagline: 'Crisp citrus in a brushed silver-white finish.',
  edition: 'Ultra Series',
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
    hdriIntensity: 0.88,
    backgroundColor: '#090b0f',
    fogColor: '#090b0f',
    fogDensity: 0.055,
    floorColor: '#12151c',
    floorRoughness: 0.54,
    particleColor: '#cbd5e1',
    particleOpacity: 0.3,
    lights: {
      key: { color: '#f8fafc', intensity: 1.95, position: [2.4, 3.2, 3.0] },
      fill: { color: '#e2e8f0', intensity: 0.5 },
      rimLeft: { color: '#94a3b8', intensity: 2.4, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#e2e8f0', intensity: 1.85, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#cbd5e1', intensity: 0.3 },
    },
    backdropAccentColor: '#64748b',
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
    badgeText: 'ULTRA SERIES',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Silver' },
      { label: 'Series', value: 'Ultra' },
    ],
  },
};
