import type { FlavourConfig } from '../schema';

export const blueEdition: FlavourConfig = {
  id: 'blue-edition',
  name: 'Blue Edition',
  tagline: 'Blue raspberry & mandarin bioluminescent fusion.',
  edition: 'Azure Concept',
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
    hdriIntensity: 1.0,
    backgroundColor: '#030712',
    fogColor: '#030712',
    fogDensity: 0.065,
    lights: {
      key: { color: '#e0f2fe', intensity: 2.2, position: [2.4, 3.0, 2.8] },
      rimLeft: { color: '#06b6d4', intensity: 3.0, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#8b5cf6', intensity: 2.4, position: [3.0, 1.2, -2.2] },
      ambientFill: { color: '#67e8f9', intensity: 0.3 },
    },
    backdropAccentColor: '#06b6d4',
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
    badgeText: 'AZURE CONCEPT',
    nutritionHighlights: [
      { label: 'Volume', value: '500 ml' },
      { label: 'Finish', value: 'Metallic' },
      { label: 'Series', value: 'Blue' },
    ],
  },
};

