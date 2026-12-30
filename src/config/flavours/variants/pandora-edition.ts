import type { FlavourConfig } from '../schema';

export const pandoraEdition: FlavourConfig = {
  id: 'pandora-edition',
  name: 'Pandora Edition',
  tagline: 'Blue raspberry & mandarin with bioluminescent depth.',
  edition: 'Limited Edition',
  assets: {
    canGlb: '/models/can-pandora-edition.glb',
    propsGlb: '/models/props-pandora-edition.glb',
  },
  materials: {
    canFinish: 'brushed-metal',
    baseColor: '#0f2942',
    metalness: 0.8,
    roughness: 0.28,
    clearcoat: 0.55,
    clawAccentColor: '#22d3ee',
    clawEmissiveIntensity: 1.4,
    condensationIntensity: 0.85,
  },
  environment: {
    hdriIntensity: 1.05,
    backgroundColor: '#030712',
    fogColor: '#030712',
    fogDensity: 0.065,
    floorColor: '#070c1a',
    floorRoughness: 0.54,
    particleColor: '#06b6d4',
    particleOpacity: 0.34,
    lights: {
      key: { color: '#e0f2fe', intensity: 2.5, position: [2.4, 3.0, 2.8] },
      fill: { color: '#bae6fd', intensity: 0.46 },
      rimLeft: { color: '#06b6d4', intensity: 4.0, position: [-3.0, 1.5, -2.0] },
      rimRight: { color: '#8b5cf6', intensity: 3.4, position: [3.0, 1.2, -2.2] },
      ambientFill: { color: '#67e8f9', intensity: 0.3 },
    },
    backdropAccentColor: '#06b6d4',
  },
  motion: {
    idleFloatY: 0.055,
    idleRotationSpeed: 0.2,
    enterDuration: 1.1,
    enterEase: 'power3.out',
    heroRotationOffset: [0.06, -0.4, 0.02],
  },
  ui: {
    primaryColor: '#22d3ee',
    secondaryColor: '#a855f7',
    textColor: '#ecfeff',
    badgeText: 'LIMITED EDITION',
    nutritionHighlights: [
      { label: 'Flavour', value: 'Blue Raz' },
      { label: 'Notes', value: 'Mandarin' },
      { label: 'Caffeine', value: '160mg' },
    ],
  },
};

