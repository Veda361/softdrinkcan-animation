# Phase 2.4.1 — Texture Separation & GLB Audit Report

## 1. Before-and-After Comparison

| Metric | Phase 2.4 (Initial Export) | Phase 2.4.1 (Optimized) | Change |
| :--- | ---: | ---: | ---: |
| `public/models/monster-master-can.glb` | `7,283.4 KB` | **`313.5 KB`** | **-95.7%** |
| Embedded Images in GLB | `12` (`6,967.7 KB`) | **`0`** (`0 KB`) | **-100%** |
| Geometry / Accessor Buffer | `306.7 KB` | `306.7 KB` | Preserved |
| Material Slots Preserved | 4 (`Mat_Can_Label`, `Mat_Can_Metal`, `Mat_Can_Claw`, `Mat_Condensation`) | 4 | Preserved |
| Node Hierarchy Preserved | 6 (`Can_Root` + 5 meshes) | 6 | Preserved |
| Compression / Decoder Deps | None (native `GLTFLoader`) | None (native `GLTFLoader`) | Zero extra runtime deps |

## 2. Root Cause of 7.28 MB GLB

Inspecting the Phase 2.4 GLB JSON/BIN chunks revealed `6,967.7 KB` (**93.4%**) was 12 embedded PNG textures (`label_base_*`, `claw_*`, `metal_brushed_*`, `condensation_*_v2`), while pure mesh geometry and accessors were only `306.7 KB`.

## 3. Separated Runtime Architecture

- **Shared Master Geometry**: `/models/monster-master-can.glb` (`313.5 KB`)
- **Shared Textures** (`/textures/shared/`): `metal_brushed_*.webp`, `condensation_*_v2.webp`, `claw_normal.webp`, `claw_roughness.webp`
- **Per-Flavour Textures** (`/textures/flavours/{flavour_id}/`): `label_albedo.webp`, `label_normal.webp`, `label_metallic_roughness.webp`, `claw_albedo.webp`
- **Runtime Patching**: `src/scene/materials/canMaterials.ts` loads external WebP maps with `flipY = false` and glTF-compliant `SRGBColorSpace` / `NoColorSpace`.

