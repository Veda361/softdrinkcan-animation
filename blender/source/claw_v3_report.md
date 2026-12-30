# Final Claw Emblem Refinement Report (Phase 2.2.2)

- **Project**: `blender/source/monster_master_can_pbr_v3.blend`
- **Geometry (`Can_ClawEmblem`)**: `268` tris, `140` verts, `0` non-manifold, `0` loose, `0` zero-area, `has_uvs=True`
- **glTF 2.0 Compatibility (`Mat_Can_Claw`)**: `PASS` (unsupported nodes: `None`)
- **Material Changes**: Removed flat emission wash (`Emission Strength = 0.0`), raised metallic to `0.68`, and wired SDF-derived `claw_albedo.png` (deep emerald center + dark anodized edge outline), `claw_roughness.png`, and `claw_normal.png`.
