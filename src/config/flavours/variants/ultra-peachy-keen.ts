import type { FlavourConfig } from '../schema';

export const ultraPeachyKeen: FlavourConfig = {
  id: 'ultra-peachy-keen',
  name: 'Ultra Peachy Keen',
  tagline: 'Sun-ripened peach energy with crisp finish.',
  edition: 'Ultra Series',
  assets: {
    canGlb: '/models/monster-master-can.glb',
    textures: {
      albedo: '/textures/flavours/ultra_peachy_keen/label_albedo.webp',
      metallicRoughness: '/textures/flavours/ultra_peachy_keen/label_metallic_roughness.webp',
      normal: '/textures/flavours/ultra_peachy_keen/label_normal.webp',
      clawAlbedo: '/textures/flavours/ultra_peachy_keen/claw_albedo.webp',
    },
  },
  materials: {
    canFinish: 'matte-textured',
    baseColor: '#e47e4c',
    metalness: 0.45,
    roughness: 0.45,
    clearcoat: 0.2,
    clawAccentColor: '#f5c78e',
    clawEmissiveIntensity: 0.0,
    condensationIntensity: 0.25,
  },
  environment: {
    hdriIntensity: 0.95,
    backgroundColor: '#120805',
    fogColor: '#120805',
    fogDensity: 0.055,
    floorColor: '#170c08',
    floorRoughness: 0.56,
    particleColor: '#fb923c',
    particleOpacity: 0.34,
    lights: {
      key: { color: '#ffedd5', intensity: 2.2, position: [2.6, 2.8, 3.0] },
      fill: { color: '#fed7aa', intensity: 0.52 },
      rimLeft: { color: '#fb923c', intensity: 2.9, position: [-3.0, 1.4, -2.0] },
      rimRight: { color: '#fdba74', intensity: 1.9, position: [2.8, 1.2, -2.2] },
      ambientFill: { color: '#fed7aa', intensity: 0.34 },
    },
    backdropAccentColor: '#ea580c',
  },
  motion: {
    idleFloatY: 0.05,
    idleRotationSpeed: 0.22,
    enterDuration: 0.9,
    enterEase: 'power3.out',
    heroRotationOffset: [0.06, -0.2, -0.04],
  },
  ui: {
    primaryColor: '#fb923c',
    secondaryColor: '#fdba74',
    textColor: '#fff7ed',
    badgeText: 'ULTRA SERIES',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Matte' },
      { label: 'Series', value: 'Peach' },
    ],
  },
};
