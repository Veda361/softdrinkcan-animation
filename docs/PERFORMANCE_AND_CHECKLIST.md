# Performance, Responsive Rendering & Readiness Checklist

## 1. Responsive Rendering Strategy

- **Viewport-Adaptive Camera Framing**:
  - `CameraRig` computes horizontal vs. vertical FOV compensation on resize so the hero can never clips on narrow mobile screens (`< 640px`) and never feels too small on ultrawide monitors (`> 1920px`).
  - Breakpoint-aware stage offsets: desktop shifts the can slightly right/left to balance editorial typography; mobile centers the can vertically with HUD controls docked to the bottom thumb zone.
- **Adaptive DPR & Quality Tiers**:
  - Clamp `dpr={[1, 2]}` (never render 3x+ on mobile retina displays).
  - `QualityManager` monitors frame time; if FPS drops below threshold on low-power devices, it steps down shadow map resolution, disables expensive post-processing (bloom/DOF), and reduces particle/droplet counts.
- **Accessibility & Reduced Motion**:
  - Respect `prefers-reduced-motion: reduce`: disable continuous idle bobbing, parallax, and rapid camera sweeps; use clean cross-fades instead.

---

## 2. Performance & Memory Optimization

- **Single Persistent `<Canvas>`**: Never unmount/remount the WebGL context on flavour change or route navigation.
- **Geometry & Material Reuse**: Share base can `BufferGeometry` across variants when silhouettes match; dispose replaced textures (`texture.dispose()`) when evicted from cache.
- **Instancing**: Condensation droplets and floating atmospheric particles must use `THREE.InstancedMesh` (1 draw call) rather than individual `<mesh>` nodes.
- **Progressive Loading**:
  - Render SSR HTML/CSS hero shell immediately (`FCP` < 1s).
  - Lazy-load the R3F canvas (`next/dynamic` with `ssr: false`) and wrap 3D assets in `<Suspense>` with a branded preloader.
  - Preload only the default flavour at startup; preload adjacent flavours on idle.

---

## 3. Development Checklist

- [ ] Initialize Next.js App Router + TypeScript project (`strict: true`).
- [ ] Install core dependencies (`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `zustand`).
- [ ] Implement `FlavourConfig` schema and registry (`src/config/flavours/`).
- [ ] Build `ExperienceCanvas`, `CameraRig`, and `QualityManager` (`src/engine/`).
- [ ] Build `ProductAssembly` GLB loader with node/material contract validation (`src/scene/models/`).
- [ ] Build parameterized `EnvironmentScene` (studio HDRI, 3-point + rim lights, backdrop) (`src/scene/environments/`).
- [ ] Build `materials/` factories (can label, brushed metal, condensation, claw accent).
- [ ] Build decoupled GSAP `timelines/` with `gsap.context()` cleanup.
- [ ] Build responsive `ui/` overlay (flavour switcher, nutrition callouts, loading state, WebGL fallback).
- [ ] Verify with real Blender `.glb` exports (do not ship placeholder primitives as production assets).

---

## 4. Production Readiness Checklist

- [ ] **Asset Audit**: All `.glb` files Draco-compressed; textures KTX2/WebP (`<= 2048px`); zero unreferenced textures or Blender lights/cameras in exports.
- [ ] **Draw Calls & Memory**: `< 30` draw calls per frame; `renderer.info.memory` shows zero texture/geometry leaks across 20+ flavour switches.
- [ ] **Frame Budget**: Sustained `60 FPS` on desktop, `>= 30 FPS` on mid-tier mobile.
- [ ] **Core Web Vitals**: `LCP` driven by SSR shell/poster while 3D hydrates; zero layout shift (`CLS = 0`).
- [ ] **Error & Fallback Handling**: Graceful WebGL context-lost handler and static high-res fallback if WebGL2 is unavailable.
- [ ] **Reduced Motion**: Verified `prefers-reduced-motion: reduce` disables aggressive motion.
- [ ] **Cross-Browser QA**: Tested on Chrome, Safari (WebKit WebGL nuances), Firefox, iOS Safari, and Android Chrome.

