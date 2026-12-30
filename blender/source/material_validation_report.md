# Master Can PBR Material & UV Validation Report

- **Source Project**: `blender/source/monster_master_can_pbr.blend`
- **Blender Version**: 3.6.23

## glTF 2.0 Material Compatibility

| Material | Unsupported Nodes | Textures (Power-of-Two) | Status |
| :--- | :--- | :--- | :---: |
| `Mat_Can_Label` | None | `label_base_albedo.png` (1024x1024, POT=Yes), `label_base_metallic.png` (1024x1024, POT=Yes), `label_base_roughness.png` (1024x1024, POT=Yes), `label_base_normal.png` (1024x1024, POT=Yes) | PASS |
| `Mat_Can_Metal` | None | `metal_brushed_albedo.png` (512x512, POT=Yes), `metal_brushed_roughness.png` (512x512, POT=Yes), `metal_brushed_normal.png` (512x512, POT=Yes) | PASS |
| `Mat_Can_Claw` | None | `metal_brushed_roughness.png` (512x512, POT=Yes) | PASS |
| `Mat_Condensation` | None | `condensation_albedo.png` (1024x1024, POT=Yes), `condensation_roughness.png` (1024x1024, POT=Yes), `condensation_normal.png` (1024x1024, POT=Yes) | PASS |
