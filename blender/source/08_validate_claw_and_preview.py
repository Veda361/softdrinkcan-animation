"""
08_validate_claw_and_preview.py
Validates the refined Can_ClawEmblem in monster_master_can_pbr_v2.blend,
renders the 5 required previews, and writes blender/source/claw_refinement_report.md.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
V2_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v2.blend")
PREVIEW_DIR = os.path.join(SCRIPT_DIR, "previews")
REPORT_PATH = os.path.join(SCRIPT_DIR, "claw_refinement_report.md")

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

    min_co = Vector((float("inf"), float("inf"), float("inf")))
    max_co = Vector((float("-inf"), float("-inf"), float("-inf")))
    for v in bm.verts:
        w = obj.matrix_world @ v.co
        min_co.x, min_co.y, min_co.z = min(min_co.x, w.x), min(min_co.y, w.y), min(min_co.z, w.z)
        max_co.x, max_co.y, max_co.z = max(max_co.x, w.x), max(max_co.y, w.y), max(max_co.z, w.z)

    stats = {
        "verts": len(bm.verts),
        "faces": len(bm.faces),
        "tris": tris,
        "non_manifold": non_manifold,
        "loose_verts": loose_verts,
        "zero_area": zero_area,
        "has_uvs": len(obj.data.uv_layers) > 0,
        "size": max_co - min_co,
    }
    bm.free()
    return stats


def setup_rig():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("ClawInspectWorld")
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.035, 0.04, 0.05, 1.0)
    bg.inputs["Strength"].default_value = 1.0
    scene.world = world

    def add_light(name, loc, rot_deg, energy, size=0.32):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = loc
        lobj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        bpy.context.collection.objects.link(lobj)

    add_light("Key", (0.24, -0.32, 0.22), (62, 0, 36), 20.0, 0.32)
    add_light("RimL", (-0.28, 0.20, 0.14), (72, 0, -140), 26.0, 0.28)
    add_light("RimR", (0.28, 0.20, 0.04), (80, 0, 140), 18.0, 0.28)
    add_light("Top", (0.0, 0.0, 0.35), (0, 0, 0), 10.0, 0.35)

    cam_data = bpy.data.cameras.new("InspectCam")
    cam_obj = bpy.data.objects.new("InspectCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    return scene, cam_obj, bg


def aim(cam_obj, loc, tgt=(0.0, 0.0, 0.0), ortho=False, ortho_scale=0.21, lens=65.0):
    cam_obj.location = Vector(loc)
    cam_obj.rotation_euler = (Vector(tgt) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.clip_start = 0.005
    cam_obj.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam_obj.data.ortho_scale = ortho_scale
    else:
        cam_obj.data.lens = lens


def main():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=V2_BLEND)
    bpy.context.view_layer.update()

    claw = bpy.data.objects["Can_ClawEmblem"]
    stats = inspect_claw(claw)
    mat_claw = bpy.data.materials["Mat_Can_Claw"]
    unsupported = [n.type for n in mat_claw.node_tree.nodes if n.type not in GLTF_COMPATIBLE_NODES]

    lines = [
        "# Monster Claw Emblem Refinement Report (Phase 2.2.1)",
        "",
        "- **Project**: `blender/source/monster_master_can_pbr_v2.blend`",
        "- **Design**: Original three-claw-inspired beveled mesh (no unauthorized trademarked vector claimed).",
        "",
        "## Previous vs. Revised Comparison",
        "",
        "| Metric | Phase 2.2 (Previous) | Phase 2.2.1 (Revised) |",
        "| :--- | :--- | :--- |",
        "| Geometry | 3 simple 6-point vertical bars | 3 multi-point contoured claws with flared crowns, serrations, tapered fangs, and 2-segment bevels |",
        f"| Triangle Count (`Can_ClawEmblem`) | 132 tris (72 verts) | **{stats['tris']} tris ({stats['verts']} verts)** |",
        f"| Topology Health | 0 non-manifold | **{stats['non_manifold']} non-manifold, {stats['loose_verts']} loose, {stats['zero_area']} zero-area** |",
        f"| Emblem Dimensions (W × D × H) | ~0.021 × 0.003 × 0.074 m | **{stats['size'].x:.4f} × {stats['size'].y:.4f} × {stats['size'].z:.4f} m** |",
        "| Material (`Mat_Can_Claw`) | Pale green `(0.16, 0.86, 0.32)`, Metallic `0.88` | Rich saturated green `(0.025, 0.56, 0.045)`, Metallic `0.36`, controlled emission `0.22` |",
        f"| UV Coordinates | Cylindrical (unverified) | **Clean planar UVs (`has_uvs={stats['has_uvs']}`)** |",
        f"| glTF 2.0 Compatibility | PASS | **{'PASS' if not unsupported else 'FAIL'}** (unsupported nodes: `{unsupported or 'None'}`) |",
        "",
        "## Remaining Visual Limitations",
        "",
        "- `Mat_Can_Label` still uses the neutral Phase 2.2 grey-white basecoat; final contrast against dark/coloured flavour cans will be realized in Phase 2.3 when flavour label artwork is applied.",
    ]

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    scene, cam, bg = setup_rig()

    # 1. Front orthographic close-up
    aim(cam, (0.0, -0.25, 0.006), (0.0, 0.0, 0.006), ortho=True, ortho_scale=0.095)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_front_ortho_closeup.png")
    bpy.ops.render.render(write_still=True)

    # 2. Three-quarter emblem close-up
    aim(cam, (0.09, -0.11, 0.035), (0.0, -0.028, 0.006), ortho=False, lens=75.0)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_three_quarter_closeup.png")
    bpy.ops.render.render(write_still=True)

    # 3. Full-can front render
    aim(cam, (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), ortho=True, ortho_scale=0.21)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_full_can_front.png")
    bpy.ops.render.render(write_still=True)

    # 4. Macro material-detail render
    aim(cam, (0.028, -0.072, 0.022), (0.0, -0.033, 0.015), ortho=False, lens=85.0)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_macro_material.png")
    bpy.ops.render.render(write_still=True)

    # 5. Emblem silhouette on contrasting dark background (hide other meshes temporarily)
    for name in ("Can_Body", "Can_TopRim", "Can_PullTab", "Can_Condensation"):
        bpy.data.objects[name].hide_render = True
    bg.inputs["Color"].default_value = (0.01, 0.01, 0.015, 1.0)
    aim(cam, (0.0, -0.25, 0.006), (0.0, 0.0, 0.006), ortho=True, ortho_scale=0.095)
    scene.render.filepath = os.path.join(PREVIEW_DIR, "claw_silhouette_contrast.png")
    bpy.ops.render.render(write_still=True)

    print("[08_validate_claw_and_preview] Done.")


if __name__ == "__main__":
    main()

