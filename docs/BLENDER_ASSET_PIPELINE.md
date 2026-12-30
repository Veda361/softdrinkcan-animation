# Blender-to-WebGL Asset Pipeline & Contract

> **Status Notice**: No `.glb` models, `.blend` files, or PBR texture maps exist in the workspace yet. We will **not** generate placeholder 3D models or invent Blender exports. All production 3D assets must be exported from Blender following this specification.

---

## 1. Coordinate System, Scale & Pivot Standards

- **Units**: Meters (`1 Blender unit = 1m`). A standard 500ml Monster can is approximately `0.168m` tall and `0.066m` diameter.
- **Origin / Pivot**: Placed at the **geometric center of mass** `(0, 0, 0)` of the can so orbital/hero rotations spin cleanly around the can's central axis without wobble.
- **Forward Axis**: `+Z` facing the camera (`-Y` in Blender exported with `+Y Up` enabled in glTF 2.0 exporter).
- **Transforms**: All Scale (`1, 1, 1`) and Rotation (`0, 0, 0`) transforms MUST be applied (`Ctrl+A -> All Transforms`) before export.

---

## 2. Required Mesh & Material Naming Contract

To allow the `models/` and `materials/` layers to bind deterministically without hardcoding per-flavour mesh indices, Blender exports must use consistent node and material names:

### Can Assembly (`can.glb`)
| Node Name | Purpose |
| :--- | :--- |
| `Can_Root` | Top-level empty/group node |
| `Can_Body` | Main cylindrical body & label UV surface |
| `Can_TopRim` | Brushed aluminum top & neck |
| `Can_PullTab` | Separate mesh for optional micro-animation |
| `Can_Condensation` | Optional outer droplet shell / instanced droplets |
| `Can_ClawEmblem` | Separate mesh or material slot for emissive/metallic claw |

### Material Slots
| Material Name | Driven By |
| :--- | :--- |
| `Mat_Can_Label` | Flavour albedo, roughness, normal maps |
| `Mat_Can_Metal` | Shared brushed aluminum PBR |
| `Mat_Can_Claw` | Emissive / metallic accent override |
| `Mat_Condensation` | Physical transmissive / specular droplet material |

### Optional Props Assembly (`props_<flavour>.glb`)
- Root node: `Props_Root`
- Individual floating elements named `Prop_01`, `Prop_02`, etc., so GSAP/useFrame can apply staggered bobbing and parallax.

---

## 3. Export & Optimization Settings (Blender -> GLB)

- **Format**: Binary glTF (`.glb`)
- **Compression**:
  - Geometry: **Draco** compression enabled (Quantization: Position 14-bit, Normal 10-bit, TexCoord 12-bit).
  - Textures: **WebP** or **KTX2 (Basis Universal)**, power-of-two dimensions (`1024x1024` or `2048x2048` max for hero label; `512x512` for tiling condensation).
- **Target Budgets**:
  - Hero Can GLB: `< 1.5 MB` (Draco + compressed textures), `< 35,000` triangles.
  - Props GLB (per flavour): `< 1.0 MB`, `< 20,000` triangles.
  - Total initial WebGL payload: `< 3.5 MB`.
- **Lighting/Cameras**: **Do NOT** export Blender cameras or lights inside `.glb` files; lighting and camera rigs are managed by the `environments/` and `engine/` layers.

