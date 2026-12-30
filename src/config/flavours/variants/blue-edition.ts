import type { FlavourConfig } from '../schema';

export const blueEdition: FlavourConfig = {
  id: 'blue-edition',
  name: 'Blue Edition',
  tagline: 'Blue raspberry & mandarin bioluminescent fusion.',
  edition: 'Blue Series',
  assets: {
    canGlb: '/models/monster-master-can.glb',
    textures: {
      albedo: '/textures/flavours/blue_edition/label_albedo.webp',
      metallicRoughness: '/textures/flavours/blue_edition/label_metallic_roughness.webp',
      normal: '/textures/flavours/blue_edition/label_normal.webp',
      clawAlbedo: '/textures/flavours/blue_edition/claw_albedo.webp',
    },
  },
  materials: {
    canFinish: 'brushed-metal',
    baseColor: '#071834',
    metalness: 0.48,
    roughness: 0.32,
    clearcoat: 0.45,
    clawAccentColor: '#14c7eb',
    clawEmissiveIntensity: 0.0,
    condensationIntensity: 0.22,
  },
  environment: {
    hdriIntensity: 0.92,
    backgroundColor: '#040914',
    fogColor: '#040914',
    fogDensity: 0.062,
    floorColor: '#081124',
    floorRoughness: 0.52,
    particleColor: '#38bdf8',
    particleOpacity: 0.35,
    lights: {
      key: { color: '#e0f2fe', intensity: 2.15, position: [2.4, 3.0, 2.8] },
      fill: { color: '#bae6fd', intensity: 0.46 },
      rimLeft: { color: '#0284c7', intensity: 2.85, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#38bdf8', intensity: 2.2, position: [3.0, 1.2, -2.2] },
      ambientFill: { color: '#7dd3fc', intensity: 0.28 },
    },
    backdropAccentColor: '#0284c7',
  },
  motion: {
    idleFloatY: 0.05,
    idleRotationSpeed: 0.2,
    enterDuration: 0.95,
    enterEase: 'power3.out',
    heroRotationOffset: [0.06, -0.22, 0.02],
  },
  ui: {
    primaryColor: '#22d3ee',
    secondaryColor: '#a855f7',
    textColor: '#ecfeff',
    badgeText: 'BLUE EDITION',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Metallic' },
      { label: 'Series', value: 'Blue' },
    ],
  },
};

