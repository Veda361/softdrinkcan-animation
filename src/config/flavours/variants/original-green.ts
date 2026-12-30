import type { FlavourConfig } from '../schema';

export const originalGreen: FlavourConfig = {
  id: 'original-green',
  name: 'Original Green',
  tagline: 'High-voltage citrus on satin-black aluminium.',
  edition: 'Original Series',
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
    hdriIntensity: 0.9,
    backgroundColor: '#050705',
    fogColor: '#050705',
    fogDensity: 0.06,
    floorColor: '#0b0e0b',
    floorRoughness: 0.6,
    particleColor: '#95ff00',
    particleOpacity: 0.38,
    lights: {
      key: { color: '#f0fdf4', intensity: 2.3, position: [2.4, 3.0, 3.0] },
      fill: { color: '#d1fae5', intensity: 0.45 },
      rimLeft: { color: '#95ff00', intensity: 2.85, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#4ade80', intensity: 1.85, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#bbf7d0', intensity: 0.28 },
    },
    backdropAccentColor: '#4d7c0f',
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
    badgeText: 'ORIGINAL',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Satin' },
      { label: 'Series', value: 'Green' },
    ],
  },
};

