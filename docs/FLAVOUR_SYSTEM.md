# Reusable Flavour Configuration System

## 1. Design Goal

Adding a new Monster Energy product variant (e.g., *Zero Ultra*, *Ultra Peachy Keen*, *Ultra Fantasy Ruby Red*, *Avatar Pandora Edition*) must require **zero changes** to the rendering engine, camera rig, or timeline system. A flavour is defined purely as a typed configuration object paired with its Blender-exported assets.

---

## 2. `FlavourConfig` Schema (Proposed)

```ts
export interface FlavourConfig {
  id: string; // e.g. "ultra-peachy-keen"
  name: string; // Display name: "Ultra Peachy Keen"
  tagline: string;
  edition?: string; // Optional sub-series / collab badge

  assets: {
    /** Path to the Blender-exported .glb for the can (or shared base can) */
    canGlb: string;
    /** Optional flavour-specific prop assembly .glb (fruit, ice, botanicals) */
    propsGlb?: string;
    /** Optional texture overrides when sharing a base can mesh */
    textures?: {
      albedo?: string;
      roughness?: string;
      normal?: string;
      emissive?: string;
    };
  };

  materials: {
    canFinish: 'matte-textured' | 'brushed-metal' | 'satin-gloss' | 'condensation-heavy';
    baseColor: string;
    metalness: number;
    roughness: number;
    clearcoat?: number;
    clawAccentColor: string;
    clawEmissiveIntensity: number;
    condensationIntensity: number; // 0..1 controls droplet layer opacity/bump
  };

  environment: {
    hdriPreset: string; // Path to studio .hdr/.exr
    hdriIntensity: number;
    backgroundColor: string;
    fogColor: string;
    fogDensity: number;
    lights: {
      key: { color: string; intensity: number; position: [number, number, number] };
      rimLeft: { color: string; intensity: number; position: [number, number, number] };
      rimRight: { color: string; intensity: number; position: [number, number, number] };
      ambientFill: { color: string; intensity: number };
    };
    backdropAccentColor: string;
  };

  motion: {
    /** Idle float amplitude & speed */
    idleFloatY: number;
    idleRotationSpeed: number;
    /** Transition feel when switching into this flavour */
    enterDuration: number;
    enterEase: string; // e.g. "power3.out"
    heroRotationOffset: [number, number, number];
  };

  ui: {
    primaryColor: string;
    secondaryColor: string;
    textColor: string;
    badgeText: string;
    nutritionHighlights: Array<{ label: string; value: string }>;
  };
}
```

---

## 3. Variant Resolution & Fallback Strategy

1. **Registry Lookup**: `getFlavourById(id)` returns the matching `FlavourConfig` or falls back to the designated default flavour.
2. **Preloading**: Adjacent flavours in the carousel/switcher are prefetched using `useGLTF.preload(config.assets.canGlb)` during idle browser time (`requestIdleCallback`).
3. **Transition Lifecycle**:
   - **Exit**: GSAP animates current can out (spin + scale/translate + dim rim lights).
   - **Swap**: `StageDirector` updates `activeFlavour` ref; shared meshes patch materials/textures in-place without unmounting the `<Canvas>`.
   - **Enter**: GSAP animates new flavour in with its `motion.enterEase` and interpolates environment light colors/intensities smoothly via `gsap.to(light.color, ...)`.

---

## 4. Reference Flavours Identified in Workspace

Based on the reference imagery currently in the workspace root (no 3D assets exist yet):
- **Zero Ultra** (White/Silver monochrome, condensation-heavy, crisp ice/electric rim)
- **Ultra Peachy Keen** (Peach metallic, warm amber splash/peach props)
- **Ultra Fantasy Ruby Red** (Vibrant pink/crimson, satin/grapefruit aesthetic)
- **Avatar — Pandora Edition** (Bioluminescent cyan/violet, dark studio with glowing flora accents)

