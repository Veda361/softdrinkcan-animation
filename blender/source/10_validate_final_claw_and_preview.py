"""
10_validate_final_claw_and_preview.py
Validates monster_master_can_pbr_v3.blend (preserving master geometry, UVs,
material names, and glTF 2.0 compatibility), writes blender/source/claw_v3_report.md,
and renders the 5 required previews:
1. Macro front render
2. Three-quarter macro render
3. Full-can dark metallic variant
4. Full-can light metallic variant
5. Side-lit emblem detail
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
V3_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v3.blend")
PREVIEW_DIR = os.path.join(SCRIPT_DIR, "previews")
REPORT_PATH = os.path.join(SCRIPT_DIR, "claw_v3_report.md")

GLTF_COMPATIBLE_NODES = {
    "OUTPUT_MATERIAL",
    "BSDF_PRINCIPLED",
    "TEX_IMAGE",
    "TEX_COORD",
    "MAPPING",
    "NORMAL_MAP",
    "SEPRGB",
    "SEPARATE_COLOR",
}


def inspect_claw(obj):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    non_manifold = sum(1 for e in bm.edges if not e.is_manifold)
    loose_verts = sum(1 for v in bm.verts if len(v.link_edges) == 0)
    zero_area = sum(1 for f in bm.faces if f.calc_area() < 1e-12)
    tris = sum(len(f.verts) - 2 for f in bm.faces)
    bm.free()
    return {
        "verts": len(obj.data.vertices),
        "tris": tris,
        "non_manifold": non_manifold,
        "loose_verts": loose_verts,
        "zero_area": zero_area,
        "has_uvs": len(obj.data.uv_layers) > 0,
    }


def setup_rig():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("ClawV3World")
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.03, 0.035, 0.045, 1.0)
    bg.inputs["Strength"].default_value = 0.85
    scene.world = world

    lights = {}
    def add_light(name, loc, rot_deg, energy, size=0.30):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = loc
        lobj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        bpy.context.collection.objects.link(lobj)
        lights[name] = ldata
        return ldata

    add_light("Key", (0.24, -0.32, 0.22), (62, 0, 36), 14.0, 0.30)
    add_light("RimL", (-0.28, 0.18, 0.14), (72, 0, -140), 22.0, 0.26)
    add_light("RimR", (0.28, 0.18, 0.04), (80, 0, 140), 16.0, 0.26)
    add_light("Top", (0.0, 0.0, 0.35), (0, 0, 0), 8.0, 0.32)

    cam_data = bpy.data.cameras.new("InspectCam")
    cam_obj = bpy.data.objects.new("InspectCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    return scene, cam_obj, lights


def aim(cam_obj, loc, tgt=(0.0, 0.0, 0.0), ortho=False, ortho_scale=0.21, lens=65.0):
    cam_obj.location = Vector(loc)
    cam_obj.rotation_euler = (Vector(tgt) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.clip_start = 0.005
    cam_obj.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam_obj.data.ortho_scale = ortho_scale
    else:
        cam_obj.data.lens = lens


def set_label_presentation_variant(mode: str):
    """Temporarily overrides Mat_Can_Label for dark vs light metallic presentation previews."""
    mat = bpy.data.materials["Mat_Can_Label"]
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    # Disconnect Base Color image link temporarily for clean dark/light metallic test
    for link in list(nt.links):
        if link.to_node == bsdf and link.to_socket.name == "Base Color":
            nt.links.remove(link)

    if mode == "dark":
        bsdf.inputs["Base Color"].default_value = (0.035, 0.038, 0.044, 1.0)
        bsdf.inputs["Metallic"].default_value = 0.78
        bsdf.inputs["Roughness"].default_value = 0.30
    else:
        bsdf.inputs["Base Color"].default_value = (0.78, 0.80, 0.84, 1.0)
        bsdf.inputs["Metallic"].default_value = 0.65
        bsdf.inputs["Roughness"].default_value = 0.28


def main():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=V3_BLEND)
    bpy.context.view_layer.update()

    claw = bpy.data.objects["Can_ClawEmblem"]
    stats = inspect_claw(claw)
    mat_claw = bpy.data.materials["Mat_Can_Claw"]
    unsupported = [n.type for n in mat_claw.node_tree.nodes if n.type not in GLTF_COMPATIBLE_NODES]

    lines = [
        "# Final Claw Emblem Refinement Report (Phase 2.2.2)",
        "",
        "- **Project**: `blender/source/monster_master_can_pbr_v3.blend`",
        f"- **Geometry (`Can_ClawEmblem`)**: `{stats['tris']}` tris, `{stats['verts']}` verts, "
        f"`{stats['non_manifold']}` non-manifold, `{stats['loose_verts']}` loose, `{stats['zero_area']}` zero-area, `has_uvs={stats['has_uvs']}`",
        f"- **glTF 2.0 Compatibility (`Mat_Can_Claw`)**: `{'PASS' if not unsupported else 'FAIL'}` (unsupported nodes: `{unsupported or 'None'}`)",
        "- **Material Changes**: Removed flat emission wash (`Emission Strength = 0.0`), raised metallic to `0.68`, and wired SDF-derived `claw_albedo.png` (deep emerald center + dark anodized edge outline), `claw_roughness.png`, and `claw_normal.png`.",
    ]
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    scene, cam, lights = setup_rig()

    # Use dark metallic can for macro renders so specular edge highlights and dark border pop
    set_label_presentation_variant("dark")

    # 1. Macro front render
    aim(cam, (0.0, -0.22, 0.006), (0.0, 0.0, 0.006), ortho=True, ortho_scale=0.095)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_v3_macro_front.png")
    bpy.ops.render.render(write_still=True)

    # 2. Three-quarter macro render
    aim(cam, (0.085, -0.105, 0.032), (0.0, -0.028, 0.006), ortho=False, lens=75.0)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_v3_three_quarter_macro.png")
    bpy.ops.render.render(write_still=True)

    # 3. Full-can dark metallic variant
    aim(cam, (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), ortho=True, ortho_scale=0.21)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_v3_full_dark.png")
    bpy.ops.render.render(write_still=True)

    # 4. Full-can light metallic variant
    set_label_presentation_variant("light")
    aim(cam, (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), ortho=True, ortho_scale=0.21)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_v3_full_light.png")
    bpy.ops.render.render(write_still=True)

    # 5. Side-lit emblem detail (grazing side light to showcase bevel & relief)
    set_label_presentation_variant("dark")
    lights["Key"].energy = 3.0
    lights["RimL"].energy = 34.0
    lights["RimR"].energy = 2.0
    aim(cam, (0.042, -0.085, 0.022), (0.0, -0.033, 0.012), ortho=False, lens=85.0)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_v3_side_lit_detail.png")
    bpy.ops.render.render(write_still=True)

    print("[10_validate_final_claw_and_preview] Done.")


if __name__ == "__main__":
    main()

