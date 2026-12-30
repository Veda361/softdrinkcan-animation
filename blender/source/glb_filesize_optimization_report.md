# Phase 2.4 File-Size Optimization Report

- **Shared Master GLB**: `/models/monster-master-can.glb` — **313.5 KB** (no Draco required; native `GLTFLoader`)
- **Source PNG Texture Total**: `33.75 MB`
- **Optimized WebP Texture Total**: `1.96 MB` (**94.2% reduction**)

| Asset | Resolution | Source PNG (KB) | Optimized WebP (KB) |
| :--- | :---: | ---: | ---: |
| `shared/condensation_albedo_v2.webp` | 1024x1024 | 33.9 | 13.4 |
| `shared/condensation_normal_v2.webp` | 1024x1024 | 76.0 | 20.7 |
| `shared/condensation_roughness_v2.webp` | 1024x1024 | 15.7 | 17.9 |
| `shared/metal_brushed_albedo.webp` | 512x512 | 87.5 | 1.9 |
| `shared/metal_brushed_normal.webp` | 512x512 | 189.2 | 5.6 |
| `shared/metal_brushed_roughness.webp` | 512x512 | 54.3 | 2.2 |
| `shared/claw_normal.webp` | 1024x1024 | 1207.8 | 7.0 |
| `shared/claw_roughness.webp` | 1024x1024 | 795.7 | 34.8 |
| `ultra_peachy_keen/label_albedo.webp` | 2048x2048 | 84.7 | 79.4 |
| `ultra_peachy_keen/label_normal.webp` | 2048x2048 | 3082.4 | 56.4 |
| `ultra_peachy_keen/claw_albedo.webp` | 1024x1024 | 806.0 | 36.7 |
| `ultra_peachy_keen/label_metallic_roughness.webp` | 2048x2048 | 2290.8 | 188.5 |
| `ultra_fantasy_ruby_red/label_albedo.webp` | 2048x2048 | 86.5 | 73.7 |
| `ultra_fantasy_ruby_red/label_normal.webp` | 2048x2048 | 3105.8 | 60.4 |
| `ultra_fantasy_ruby_red/claw_albedo.webp` | 1024x1024 | 1042.4 | 30.0 |
| `ultra_fantasy_ruby_red/label_metallic_roughness.webp` | 2048x2048 | 2295.6 | 179.4 |
| `original_green/label_albedo.webp` | 2048x2048 | 70.5 | 67.7 |
| `original_green/label_normal.webp` | 2048x2048 | 3101.2 | 84.0 |
| `original_green/claw_albedo.webp` | 1024x1024 | 975.5 | 35.2 |
| `original_green/label_metallic_roughness.webp` | 2048x2048 | 2287.7 | 177.3 |
| `ultra_white/label_albedo.webp` | 2048x2048 | 81.0 | 72.7 |
| `ultra_white/label_normal.webp` | 2048x2048 | 3043.8 | 91.4 |
| `ultra_white/claw_albedo.webp` | 1024x1024 | 1007.6 | 28.6 |
| `ultra_white/label_metallic_roughness.webp` | 2048x2048 | 2296.0 | 200.8 |
| `blue_edition/label_albedo.webp` | 2048x2048 | 86.1 | 99.6 |
| `blue_edition/label_normal.webp` | 2048x2048 | 3038.0 | 98.7 |
| `blue_edition/claw_albedo.webp` | 1024x1024 | 1021.5 | 39.1 |
| `blue_edition/label_metallic_roughness.webp` | 2048x2048 | 2299.5 | 198.9 |
