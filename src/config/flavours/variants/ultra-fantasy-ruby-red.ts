import type { FlavourConfig } from '../schema';

export const ultraFantasyRubyRed: FlavourConfig = {
  id: 'ultra-fantasy-ruby-red',
  name: 'Ultra Fantasy Ruby Red',
  tagline: 'Ruby grapefruit & electric citrus in a satin finish.',
  edition: 'Ultra Series',
  assets: {
    canGlb: '/models/monster-master-can.glb',
    textures: {
      albedo: '/textures/flavours/ultra_fantasy_ruby_red/label_albedo.webp',
      metallicRoughness: '/textures/flavours/ultra_fantasy_ruby_red/label_metallic_roughness.webp',
      normal: '/textures/flavours/ultra_fantasy_ruby_red/label_normal.webp',
      clawAlbedo: '/textures/flavours/ultra_fantasy_ruby_red/claw_albedo.webp',
    },
  },
  materials: {
    canFinish: 'satin-gloss',
    baseColor: '#ce2266',
    metalness: 0.48,
    roughness: 0.34,
    clearcoat: 0.45,
    clawAccentColor: '#f5d6e6',
    clawEmissiveIntensity: 0.0,
    condensationIntensity: 0.25,
  },
  environment: {
    hdriIntensity: 0.95,
    backgroundColor: '#13050c',
    fogColor: '#13050c',
    fogDensity: 0.058,
    floorColor: '#190810',
    floorRoughness: 0.52,
    particleColor: '#f472b6',
    particleOpacity: 0.36,
    lights: {
      key: { color: '#fce7f3', intensity: 2.15, position: [2.2, 3.0, 3.2] },
      fill: { color: '#fbcfe8', intensity: 0.48 },
      rimLeft: { color: '#e11d48', intensity: 2.75, position: [-3.0, 1.6, -2.0] },
      rimRight: { color: '#ec4899', intensity: 2.0, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#fbcfe8', intensity: 0.32 },
    },
    backdropAccentColor: '#be185d',
  },
  motion: {
    idleFloatY: 0.045,
    idleRotationSpeed: 0.22,
    enterDuration: 0.9,
    enterEase: 'power4.out',
    heroRotationOffset: [0.04, -0.25, 0.03],
  },
  ui: {
    primaryColor: '#ec4899',
    secondaryColor: '#f43f5e',
    textColor: '#fdf2f8',
    badgeText: 'ULTRA SERIES',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Satin' },
      { label: 'Series', value: 'Ruby' },
    ],
  },
};
