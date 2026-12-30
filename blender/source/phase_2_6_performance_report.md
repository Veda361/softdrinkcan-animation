# Phase 2.6 — Environment & Responsive Performance Report

- **Reflection Strategy**: Uses lightweight `StudioFloor` (`MeshStandardMaterial`) + `ContactShadows` + procedural `Lightformer` IBL instead of expensive real-time `MeshReflectorMaterial` double-pass rendering.
- **Backdrop Cost**: `1` quad (`StudioBackdrop`) with analytical distance glow.
- **Quality Scaling**:
  - `high`: `dpr={[1, 2]}`, `1024x1024` shadow map, `256` IBL resolution, `512` contact shadows.
  - `medium`: `dpr={[1, 1.5]}`, `512x512` shadow map, `128` IBL resolution, `256` contact shadows.
  - `low`: `dpr={[1, 1]}`, shadows & `ContactShadows` disabled.
- **Live Browser FPS / Draw Calls**: Not measured on this headless host (Chrome DevTools unavailable).

