# Phase 2.5 — Performance & Runtime Readiness Report

- **Shared Geometry**: `1` GLB (`313.5 KB`, `7,776` tris, `5,571` verts) shared across all 5 flavours without re-downloading or re-uploading geometry.
- **Initial Network Payload**: `~870.9 KB` (`0.85 MB` = `313.5 KB` GLB + `196.4 KB` shared WebP + `~361 KB` default flavour WebP).
- **Flavour Switch Payload**: `~343–436 KB` per uncached flavour (preloaded on idle for adjacent flavours).
- **Estimated Active GPU Texture Memory**: `~75 MB` uncompressed VRAM for active flavour + shared maps.
- **Live Browser Telemetry (`CALLS`, `TRIS`, `FPS`)**: **Not captured** (Chrome DevTools unavailable on this headless host; telemetry HUD is wired in [QualityManager.tsx](file:///home/dev/Desktop/montser-animation/src/engine/QualityManager.tsx) and [ExperienceHUD.tsx](file:///home/dev/Desktop/montser-animation/src/ui/ExperienceHUD.tsx) for instant live inspection).

