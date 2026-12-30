export type CanFinish =
  | 'matte-textured'
  | 'brushed-metal'
  | 'satin-gloss'
  | 'condensation-heavy';

export interface LightSpec {
  color: string;
  intensity: number;
  position: [number, number, number];
}

export interface FlavourAssets {
  /** Path to the Blender-exported .glb for the can (relative to /public) */
  canGlb: string;
  /** Optional flavour-specific hero prop assembly .glb */
  propsGlb?: string;
  /** Optional texture overrides when sharing a base can mesh */
  textures?: {
    albedo?: string;
    roughness?: string;
    metallicRoughness?: string;
    normal?: string;
    emissive?: string;
    clawAlbedo?: string;
  };
}

export interface FlavourMaterials {
  canFinish: CanFinish;
  baseColor: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clawAccentColor: string;
  clawEmissiveIntensity: number;
  condensationIntensity: number;
}

export interface FlavourEnvironment {
  hdriPreset?: string;
  hdriIntensity: number;
  backgroundColor: string;
  fogColor: string;
  fogDensity: number;
  floorColor: string;
  floorRoughness: number;
  particleColor: string;
  particleOpacity: number;
  lights: {
    key: LightSpec;
    fill: { color: string; intensity: number };
    rimLeft: LightSpec;
    rimRight: LightSpec;
    ambientFill: { color: string; intensity: number };
  };
  backdropAccentColor: string;
}

export interface FlavourMotion {
  idleFloatY: number;
  idleRotationSpeed: number;
  enterDuration: number;
  enterEase: string;
  heroRotationOffset: [number, number, number];
}

export interface FlavourUI {
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  badgeText: string;
  nutritionHighlights: Array<{ label: string; value: string }>;
}

export interface FlavourConfig {
  id: string;
  name: string;
  tagline: string;
  edition?: string;
  assets: FlavourAssets;
  materials: FlavourMaterials;
  environment: FlavourEnvironment;
  motion: FlavourMotion;
  ui: FlavourUI;
}

