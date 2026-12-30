# Monster Energy Cinematic 3D Product Experience — System Architecture

## 1. Overview

This document defines the technical architecture for the **Monster Energy Cinematic 3D Product Experience**. The platform is built on **Next.js (App Router)**, **TypeScript**, **Three.js**, **React Three Fiber (R3F)**, **Drei**, and **GSAP**, consuming **Blender-generated `.glb` assets**.

The core architectural goal is **zero engine duplication across product variants**: a single, data-driven 3D rendering engine renders any Monster Energy flavour by consuming a declarative `FlavourConfig` object.

---

## 2. Separation of Concerns

All runtime modules are strictly partitioned into six independent layers:

| Layer | Responsibility | Must NOT Contain |
| :--- | :--- | :--- |
| **1. `models/`** | Loading, caching, and normalizing Blender `.glb` meshes (can body, tab, condensation shell, props) via `useGLTF` and exposing typed node/material references. | Hardcoded flavour colors, GSAP timelines, or DOM UI. |
| **2. `environments/`** | Stage geometry, HDRI/IBL studio lighting rigs, key/fill/rim lights, atmospheric fog, and backdrop shaders parameterized by the active flavour. | Can mesh logic or product-specific scroll/timeline choreography. |
| **3. `materials/`** | Reusable PBR/physical material factories & runtime patchers (brushed aluminum, matte powder-coat, condensation droplets, emissive claw accents, liquid/ice shaders). | Scene graph layout or UI state. |
| **4. `timelines/`** | Pure GSAP timelines (`gsap.timeline`) operating on exposed Three.js `Object3D` refs, camera rig refs, and shader uniforms (intro reveal, scroll-scrubbed rotation, flavour transition, idle float). | React JSX, direct asset fetching, or hardcoded flavour IDs. |
| **5. `flavours/`** | Declarative `FlavourConfig` registry (TypeScript) defining each variant's GLB path/node overrides, material parameters, lighting palette, environment preset, motion feel, and UI tokens. | Rendering logic or Three.js imperative setup. |
| **6. `ui/`** | Next.js App Router pages, HUD overlays, flavour selector, spec callouts, and accessibility/fallback controls subscribing to lightweight state (Zustand/Context) synced with the active flavour. | Direct Three.js scene mutations outside timeline/store triggers. |

---

## 3. Proposed Directory Structure

```text
montser-animation/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── FLAVOUR_SYSTEM.md
│   ├── BLENDER_ASSET_PIPELINE.md
│   └── PERFORMANCE_AND_CHECKLIST.md
├── public/
│   ├── models/                  # Blender-exported .glb files (Draco-compressed)
│   ├── textures/                # KTX2 / WebP normal, roughness, condensation maps
│   └── hdri/                    # Studio .hdr / .exr environment maps
└── src/
    ├── app/                     # Next.js App Router (layout, page, global styles)
    ├── config/
    │   └── flavours/            # Flavour registry & per-flavour config modules
    │       ├── schema.ts        # Strict TypeScript interfaces & Zod validation
    │       ├── index.ts         # Registry map & lookup helpers
    │       └── variants/        # Individual flavour definitions (e.g., ultra-white.ts)
    ├── engine/
    │   ├── ExperienceCanvas.tsx # Single persistent R3F <Canvas> & WebGL error boundary
    │   ├── StageDirector.tsx    # Orchestrates active flavour -> model + env + timeline
    │   ├── CameraRig.tsx        # Responsive camera framing & pointer/scroll parallax
    │   └── QualityManager.tsx   # Adaptive DPR, shadow/postprocessing tiers
    ├── scene/
    │   ├── models/              # GLB loaders & normalized ProductAssembly component
    │   ├── environments/        # StudioRig, RimLights, AtmosphericBackdrop, Floor
    │   └── materials/           # Material factories (CanBody, Condensation, ClawAccent)
    ├── timelines/               # Decoupled GSAP timeline builders (intro, transition, scroll)
    ├── state/                   # Lightweight store (activeFlavourId, phase, qualityTier)
    └── ui/                      # HUD, FlavourSwitcher, HeroCopy, Preloader, ReducedMotion
```

---

## 4. Single-Engine Multi-Variant Data Flow

```text
[User selects flavour / Scroll trigger]
        │
        ▼
[State Store: activeFlavourId]
        │
        ├───────────────────────────────────────────┐
        ▼                                           ▼
[UI Layer (HUD / Copy / Theme)]          [StageDirector (inside R3F Canvas)]
  Reads flavour.ui tokens                  Reads flavour.model, .materials,
  (typography, accent, nutrition)          .environment, .motion
                                                    │
                    ┌───────────────────────────────┼───────────────────────────────┐
                    ▼                               ▼                               ▼
           [ProductAssembly]               [EnvironmentScene]              [GSAP Timelines]
        Loads/swaps GLB or patches      Updates HDRI, rim lights,       Plays exit -> swap ->
        shared base mesh + textures     fog & backdrop uniforms         enter choreography
```

### Key Architectural Invariant
- **Shared Base Geometry vs. Variant GLB**: If multiple flavours share the exact 500ml/16oz can silhouette from Blender, `ProductAssembly` mounts **one** base can geometry and swaps only texture maps/material parameters—eliminating geometry re-upload hitches. If a variant has unique hero props (e.g., floating peach slices, ice shards, Pandora flora), those are mounted as an additive `propsGlb` slot defined in `FlavourConfig`.

---

## 5. Technology Responsibilities

- **Next.js App Router**: SSR shell, metadata/SEO, font loading, static asset serving, and route-level code splitting (`dynamic(..., { ssr: false })` for the WebGL canvas).
- **TypeScript**: Strict contracts across `FlavourConfig`, GLTF node/material maps, and GSAP timeline targets.
- **Three.js / React Three Fiber**: Declarative scene graph, instancing, custom shader materials, and frame-loop (`useFrame`) management.
- **Drei**: `useGLTF` (with Draco/Meshopt), `Environment`, `Lightformer`, `ContactShadows`, `Preload`, `Html` (sparingly for 3D-anchored callouts).
- **GSAP**: Deterministic, interruptible timelines (`gsap.context()` for clean React unmount) driving camera targets, can transforms, light intensities, and shader progress uniforms.

