# Phase 2.9 — Performance Benchmark Report

## 1. Measured Asset & Build Metrics

| Metric | Measured Value | Status |
| :--- | :--- | :---: |
| Shared Master GLB (`/models/monster-master-can.glb`) | `313.5 KB` (`7,776` tris, `5,571` verts) | **PASS** |
| Shared WebP Textures (`public/textures/shared/`, 8 files) | `196.4 KB` | **PASS** |
| Per-Flavour WebP Set (`2048×2048` label + `1024×1024` claw) | `343.5 KB – 436.3 KB` | **PASS** |
| Initial Network Payload (GLB + shared + default flavour) | `~870.9 KB` (`0.85 MB`) | **PASS** |
| Next.js Production Build (`next build`) | `Compiled in 2.2s`, `TypeScript in 1266ms` | **PASS** |

## 2. Unmeasured Live Browser Metrics

- **FPS, Draw Calls (`gl.info.render.calls`), GPU Texture Memory, JS Heap, CLS, and Main-Thread Blocking**: **NOT MEASURED** (Chrome DevTools unavailable on this headless host). No synthetic or estimated browser numbers are claimed.

