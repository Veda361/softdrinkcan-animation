import type { FlavourConfig } from '../schema';

export const originalGreen: FlavourConfig = {
  id: 'original-green',
  name: 'Original Green',
  tagline: 'High-voltage citrus on satin-black aluminium.',
  edition: 'Classic Concept',
  assets: {
    canGlb: '/models/monster-master-can.glb',
    textures: {
      albedo: '/textures/flavours/original_green/label_albedo.webp',
      metallicRoughness: '/textures/flavours/original_green/label_metallic_roughness.webp',
      normal: '/textures/flavours/original_green/label_normal.webp',
      clawAlbedo: '/textures/flavours/original_green/claw_albedo.webp',
    },
  },
  materials: {
    canFinish: 'brushed-metal',
    baseColor: '#090c0a',
    metalness: 0.45,
    roughness: 0.32,
    clearcoat: 0.35,
    clawAccentColor: '#0eb813',
    clawEmissiveIntensity: 0.0,
    condensationIntensity: 0.22,
  },
  environment: {
    hdriIntensity: 1.0,
    backgroundColor: '#050806',
    fogColor: '#050806',
    fogDensity: 0.055,
    lights: {
      key: { color: '#f0fdf4', intensity: 2.3, position: [2.4, 3.0, 3.0] },
      rimLeft: { color: '#22c55e', intensity: 3.0, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#86efac', intensity: 1.9, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#bbf7d0', intensity: 0.3 },
    },
    backdropAccentColor: '#22c55e',
  },
  motion: {
    idleFloatY: 0.045,
    idleRotationSpeed: 0.22,
    enterDuration: 0.9,
    enterEase: 'power3.out',
    heroRotationOffset: [0.05, -0.22, 0.02],
  },
  ui: {
    primaryColor: '#22c55e',
    secondaryColor: '#4ade80',
    textColor: '#f0fdf4',
    badgeText: 'CLASSIC CONCEPT',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Satin' },
      { label: 'Series', value: 'Green' },
    ],
  },
};

