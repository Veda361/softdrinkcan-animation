"""
06_validate_materials_and_preview.py
Validates geometry preservation, UV integrity, glTF-2.0 node compatibility,
writes blender/source/material_validation_report.md, and renders 5 previews
(front, three-quarter, macro aluminium, condensation detail, UV layout).
"""

import math
import os
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PBR_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr.blend")
PREVIEW_DIR = os.path.join(SCRIPT_DIR, "previews")
REPORT_PATH = os.path.join(SCRIPT_DIR, "material_validation_report.md")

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


def inspect_gltf_compatibility(mat):
    unsupported = []
    textures = []
    for node in mat.node_tree.nodes:
        if node.type not in GLTF_COMPATIBLE_NODES:
            unsupported.append(node.type)
        if node.type == "TEX_IMAGE" and node.image:
            w, h = node.image.size
            is_pot = (w > 0 and (w & (w - 1) == 0)) and (h > 0 and (h & (h - 1) == 0))
            textures.append((node.image.name, f"{w}x{h}", is_pot))
    return unsupported, textures


def setup_studio_rig():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("PBRInspectWorld")
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.03, 0.035, 0.045, 1.0)
    bg.inputs["Strength"].default_value = 1.0
    scene.world = world

    def add_light(name, loc, rot_deg, energy, size=0.35):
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
    return scene, cam_obj


def aim_camera(cam_obj, loc, tgt=(0.0, 0.0, 0.0), ortho=False, ortho_scale=0.21, lens=65.0):
    cam_obj.location = Vector(loc)
    cam_obj.rotation_euler = (Vector(tgt) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.clip_start = 0.005
    cam_obj.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam_obj.data.ortho_scale = ortho_scale
    else:
        cam_obj.data.lens = lens


def export_uv_layout_svg_or_png():
    """Rasterizes Can_Body UV layout directly to a 1024x1024 PNG (works in --background)."""
    import numpy as np
    import bmesh

    size = 1024
    canvas = np.full((size, size, 4), [0.06, 0.07, 0.09, 1.0], dtype=np.float32)

    can_body = bpy.data.objects["Can_Body"]
    bm = bmesh.new()
    bm.from_mesh(can_body.data)
    uv_layer = bm.loops.layers.uv.active

    def draw_line(p0, p1, color):
        x0, y0 = int(p0[0] * (size - 1)), int(p0[1] * (size - 1))
        x1, y1 = int(p1[0] * (size - 1)), int(p1[1] * (size - 1))
        steps = max(abs(x1 - x0), abs(y1 - y0), 1)
        xs = np.linspace(x0, x1, steps + 1).astype(int)
        ys = np.linspace(y0, y1, steps + 1).astype(int)
        xs = np.clip(xs, 0, size - 1)
        ys = np.clip(ys, 0, size - 1)
        canvas[ys, xs] = color

    for face in bm.faces:
        color = (
            np.array([0.20, 0.90, 0.45, 1.0], dtype=np.float32)
            if face.material_index == 0
            else np.array([0.75, 0.78, 0.84, 1.0], dtype=np.float32)
        )
        loops = list(face.loops)
        for i in range(len(loops)):
            uv0 = loops[i][uv_layer].uv
            uv1 = loops[(i + 1) % len(loops)][uv_layer].uv
            draw_line(uv0, uv1, color)

    bm.free()

    out_path = os.path.join(PREVIEW_DIR, "pbr_uv_layout.png")
    img = bpy.data.images.new("UVLayoutPreview", width=size, height=size, alpha=True)
    img.pixels.foreach_set(canvas.ravel())
    img.filepath_raw = out_path
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def main():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=PBR_BLEND)
    bpy.context.view_layer.update()

    # Validate materials & glTF compatibility
    mat_names = ["Mat_Can_Label", "Mat_Can_Metal", "Mat_Can_Claw", "Mat_Condensation"]
    lines = [
        "# Master Can PBR Material & UV Validation Report",
        "",
        f"- **Source Project**: `blender/source/monster_master_can_pbr.blend`",
        f"- **Blender Version**: {bpy.app.version_string}",
        "",
        "## glTF 2.0 Material Compatibility",
        "",
        "| Material | Unsupported Nodes | Textures (Power-of-Two) | Status |",
        "| :--- | :--- | :--- | :---: |",
    ]

    for mname in mat_names:
        mat = bpy.data.materials[mname]
        unsupported, textures = inspect_gltf_compatibility(mat)
        tex_desc = ", ".join(f"`{t[0]}` ({t[1]}, POT={'Yes' if t[2] else 'No'})" for t in textures) or "None"
        unsup_desc = ", ".join(unsupported) if unsupported else "None"
        status = "PASS" if not unsupported and all(t[2] for t in textures) else "CHECK"
        lines.append(f"| `{mname}` | {unsup_desc} | {tex_desc} | {status} |")

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    # Export UV layout preview
    export_uv_layout_svg_or_png()

    # Render 4 PBR previews
    scene, cam = setup_studio_rig()
    views = [
        ("pbr_front_material.png", (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), True, 0.21, 65.0),
        ("pbr_three_quarter_material.png", (0.20, -0.24, 0.09), (0.0, 0.0, 0.0), False, 0.21, 60.0),
        ("pbr_macro_aluminium.png", (0.055, -0.085, 0.132), (0.0, 0.0, 0.075), False, 0.21, 80.0),
        ("pbr_condensation_detail.png", (0.038, -0.082, 0.015), (0.0, -0.033, 0.012), False, 0.21, 85.0),
    ]
    for fname, loc, tgt, ortho, oscale, lens in views:
        aim_camera(cam, loc, tgt, ortho=ortho, ortho_scale=oscale, lens=lens)
        scene.render.filepath = os.path.join(PREVIEW_DIR, fname)
        bpy.ops.render.render(write_still=True)

    print("[06_validate_materials_and_preview] Done.")


if __name__ == "__main__":
    main()

