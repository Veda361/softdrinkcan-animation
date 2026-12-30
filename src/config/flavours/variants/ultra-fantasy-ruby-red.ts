import type { FlavourConfig } from '../schema';

export const ultraFantasyRubyRed: FlavourConfig = {
  id: 'ultra-fantasy-ruby-red',
  name: 'Ultra Fantasy Ruby Red',
  tagline: 'Ruby grapefruit & electric citrus in a satin finish.',
  edition: 'Concept Edition',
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
    hdriIntensity: 1.0,
    backgroundColor: '#14060d',
    fogColor: '#14060d',
    fogDensity: 0.055,
    lights: {
      key: { color: '#fce7f3', intensity: 2.2, position: [2.2, 3.0, 3.2] },
      rimLeft: { color: '#f43f5e', intensity: 2.8, position: [-3.0, 1.6, -2.0] },
      rimRight: { color: '#38bdf8', intensity: 1.8, position: [3.0, 1.0, -2.2] },
      ambientFill: { color: '#fbcfe8', intensity: 0.35 },
    },
    backdropAccentColor: '#ec4899',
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
    badgeText: 'CONCEPT EDITION',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Satin' },
      { label: 'Series', value: 'Ruby' },
    ],
  },
};
