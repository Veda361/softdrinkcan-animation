# Phase 2.4 File-Size Optimization Report

- **Shared Master GLB**: `/models/monster-master-can.glb` — **313.5 KB** (no Draco required; native `GLTFLoader`)
- **Source PNG Texture Total**: `33.38 MB`
- **Optimized WebP Texture Total**: `1.24 MB` (**96.3% reduction**)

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
| `ultra_peachy_keen/label_albedo.webp` | 2048x2048 | 49.7 | 30.5 |
| `ultra_peachy_keen/label_normal.webp` | 2048x2048 | 3052.0 | 27.4 |
| `ultra_peachy_keen/claw_albedo.webp` | 1024x1024 | 806.0 | 36.7 |
| `ultra_peachy_keen/label_metallic_roughness.webp` | 2048x2048 | 2277.0 | 116.7 |
| `ultra_fantasy_ruby_red/label_albedo.webp` | 2048x2048 | 53.0 | 34.2 |
| `ultra_fantasy_ruby_red/label_normal.webp` | 2048x2048 | 3057.5 | 29.3 |
| `ultra_fantasy_ruby_red/claw_albedo.webp` | 1024x1024 | 1042.4 | 30.0 |
| `ultra_fantasy_ruby_red/label_metallic_roughness.webp` | 2048x2048 | 2276.8 | 164.7 |
| `original_green/label_albedo.webp` | 2048x2048 | 42.2 | 19.2 |
| `original_green/label_normal.webp` | 2048x2048 | 3048.9 | 24.5 |
| `original_green/claw_albedo.webp` | 1024x1024 | 975.5 | 35.2 |
| `original_green/label_metallic_roughness.webp` | 2048x2048 | 2274.5 | 165.4 |
| `ultra_white/label_albedo.webp` | 2048x2048 | 47.6 | 23.6 |
| `ultra_white/label_normal.webp` | 2048x2048 | 3050.5 | 25.2 |
| `ultra_white/claw_albedo.webp` | 1024x1024 | 1007.6 | 28.6 |
| `ultra_white/label_metallic_roughness.webp` | 2048x2048 | 2274.9 | 165.5 |
| `blue_edition/label_albedo.webp` | 2048x2048 | 46.1 | 24.3 |
| `blue_edition/label_normal.webp` | 2048x2048 | 3047.9 | 25.3 |
| `blue_edition/claw_albedo.webp` | 1024x1024 | 1021.5 | 39.1 |
| `blue_edition/label_metallic_roughness.webp` | 2048x2048 | 2273.1 | 119.2 |
