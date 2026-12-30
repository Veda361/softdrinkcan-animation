# Phase 2.4.1 — Performance & Payload Report

## 1. Measured Asset & Payload Budgets

| Asset / Scope | Measured Size | Target | Status |
| :--- | ---: | ---: | :---: |
| Shared Master GLB (`/models/monster-master-can.glb`) | **`313.5 KB`** (`0.31 MB`) | `< 1.50 MB` | **PASS** |
| Shared WebP Textures (`public/textures/shared/`, 8 files) | **`196.4 KB`** | — | — |
| Flavour WebP Set — `ultra_peachy_keen` (4 files) | `361.0 KB` | — | — |
| Flavour WebP Set — `ultra_fantasy_ruby_red` (4 files) | `343.5 KB` | — | — |
| Flavour WebP Set — `original_green` (4 files) | `364.2 KB` | — | — |
| Flavour WebP Set — `ultra_white` (4 files) | `393.5 KB` | — | — |
| Flavour WebP Set — `blue_edition` (4 files) | `436.3 KB` | — | — |
| **Total Initial Network Payload** (GLB + shared + default flavour) | **`~870.9 KB` (`0.85 MB`)** | `< 3.50 MB` | **PASS** |

## 2. Geometry & GPU Memory Estimates

- **Triangle Count**: `7,776` tris (`5,571` verts) across 5 meshes (`Can_Body`, `Can_TopRim`, `Can_PullTab`, `Can_Condensation`, `Can_ClawEmblem`).
- **Material Count**: `4` (`Mat_Can_Label`, `Mat_Can_Metal`, `Mat_Can_Claw`, `Mat_Condensation`).
- **Estimated Uncompressed GPU Texture Memory (active flavour + shared)**:
  - `2048×2048` RGBA × 3 (`label_albedo`, `label_normal`, `label_metallic_roughness`): `~48 MB`
  - `1024×1024` RGBA × 6 (`claw_*`, `condensation_*_v2`): `~24 MB`
  - `512×512` RGBA × 3 (`metal_brushed_*`): `~3 MB`
  - **Total Active VRAM (textures)**: `~75 MB` (well within desktop and mobile WebGL2 limits).

## 3. Live Browser Draw Calls & FPS

- **Status**: **Blocked** — Chrome DevTools (`DevToolsActivePort`) is not running in this headless environment, so live WebGL `gl.info.render.calls` and FPS could not be captured.

