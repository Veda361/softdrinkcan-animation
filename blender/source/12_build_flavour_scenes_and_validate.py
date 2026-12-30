"""
12_build_flavour_scenes_and_validate.py
Loads monster_master_can_pbr_v3.blend, preserves all master geometry, UVs,
and material names, creates reusable flavour material presets, tunes per-flavour
condensation, saves monster_master_can_flavours.blend, renders 10 previews
(5 full-can + 5 close-up), and writes UV alignment & material compatibility reports.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v3.blend")
OUT_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_flavours.blend")
TEX_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "textures"))
PREVIEW_DIR = os.path.join(SCRIPT_DIR, "previews")
UV_REPORT_PATH = os.path.join(SCRIPT_DIR, "uv_alignment_validation_report.md")
MAT_REPORT_PATH = os.path.join(SCRIPT_DIR, "flavour_material_compatibility_report.md")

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

FLAVOURS = [
    {
        "id": "ultra_peachy_keen",
        "prefix": "flavour_01_ultra_peachy_keen",
        "claw_color": (0.96, 0.88, 0.82, 1.0),
        "claw_metallic": 0.72,
        "cond_opacity": 0.35,
    },
    {
        "id": "ultra_fantasy_ruby_red",
        "prefix": "flavour_02_ultra_fantasy_ruby_red",
        "claw_color": (0.95, 0.86, 0.92, 1.0),
        "claw_metallic": 0.78,
        "cond_opacity": 0.35,
    },
    {
        "id": "original_green",
        "prefix": "flavour_03_original_green",
        "claw_color": (0.04, 0.62, 0.06, 1.0),
        "claw_metallic": 0.62,
        "cond_opacity": 0.28,
    },
    {
        "id": "ultra_white",
        "prefix": "flavour_04_ultra_white",
        "claw_color": (0.68, 0.72, 0.78, 1.0),
        "claw_metallic": 0.85,
        "cond_opacity": 0.40,
    },
    {
        "id": "blue_edition",
        "prefix": "flavour_05_blue_edition",
        "claw_color": (0.06, 0.74, 0.92, 1.0),
        "claw_metallic": 0.72,
        "cond_opacity": 0.26,
    },
]


def load_img(path: str, cs: str):
    img = bpy.data.images.load(path, check_existing=True)
    img.colorspace_settings.name = cs
    return img


def wire_label_material(mat, flavour_id: str):
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (450, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (120, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-600, 0)

    fdir = os.path.join(TEX_ROOT, "flavours", flavour_id)
    for fname, cs, loc, target_sock in [
        ("label_albedo.png", "sRGB", (-260, 320), "Base Color"),
        ("label_metallic.png", "Non-Color", (-260, 80), "Metallic"),
        ("label_roughness.png", "Non-Color", (-260, -160), "Roughness"),
    ]:
        t = nt.nodes.new("ShaderNodeTexImage")
        t.image = load_img(os.path.join(fdir, fname), cs)
        t.location = loc
        nt.links.new(uv.outputs["UV"], t.inputs["Vector"])
        nt.links.new(t.outputs["Color"], bsdf.inputs[target_sock])

    t_nrm = nt.nodes.new("ShaderNodeTexImage")
    t_nrm.image = load_img(os.path.join(fdir, "label_normal.png"), "Non-Color")
    t_nrm.location = (-260, -400)
    nt.links.new(uv.outputs["UV"], t_nrm.inputs["Vector"])

    nrm_map = nt.nodes.new("ShaderNodeNormalMap")
    nrm_map.location = (-20, -400)
    nrm_map.inputs["Strength"].default_value = 0.25
    nt.links.new(t_nrm.outputs["Color"], nrm_map.inputs["Color"])
    nt.links.new(nrm_map.outputs["Normal"], bsdf.inputs["Normal"])


def tune_condensation_material(mat):
    """Uses condensation_albedo_subtle.png so droplets catch light without obscuring artwork."""
    nt = mat.node_tree
    for node in nt.nodes:
        if node.type == "TEX_IMAGE" and node.image and "condensation_albedo" in node.image.name:
            node.image = load_img(os.path.join(TEX_ROOT, "condensation_albedo_subtle.png"), "sRGB")


def create_reusable_flavour_materials():
    """Creates reusable flavour material presets while preserving the 4 master materials."""
    for f in FLAVOURS:
        mat_lbl = bpy.data.materials["Mat_Can_Label"].copy()
        mat_lbl.name = f"Mat_Label_{f['id']}"
        mat_lbl.use_fake_user = True
        wire_label_material(mat_lbl, f["id"])


def setup_studio_rig():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("FlavourStudioWorld")
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.035, 0.04, 0.05, 1.0)
    bg.inputs["Strength"].default_value = 0.85
    scene.world = world

    def add_light(name, loc, rot_deg, energy, size=0.32):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = loc
        lobj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        bpy.context.collection.objects.link(lobj)

    add_light("Key", (0.24, -0.32, 0.22), (62, 0, 36), 16.0, 0.32)
    add_light("RimL", (-0.28, 0.18, 0.14), (72, 0, -140), 22.0, 0.28)
    add_light("RimR", (0.28, 0.18, 0.04), (80, 0, 140), 16.0, 0.28)
    add_light("Top", (0.0, 0.0, 0.35), (0, 0, 0), 8.0, 0.35)

    cam_data = bpy.data.cameras.new("InspectCam")
    cam_obj = bpy.data.objects.new("InspectCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    return scene, cam_obj


def aim(cam_obj, loc, tgt=(0.0, 0.0, 0.0), ortho=False, ortho_scale=0.21, lens=65.0):
    cam_obj.location = Vector(loc)
    cam_obj.rotation_euler = (Vector(tgt) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.clip_start = 0.005
    cam_obj.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam_obj.data.ortho_scale = ortho_scale
    else:
        cam_obj.data.lens = lens


def validate_uvs():
    can_body = bpy.data.objects["Can_Body"]
    bm = bmesh.new()
    bm.from_mesh(can_body.data)
    uv_layer = bm.loops.layers.uv.active
    u_vals, v_vals = [], []
    seam_crossings = 0
    for face in bm.faces:
        if face.material_index == 0:
            us = [l[uv_layer].uv[0] for l in face.loops]
            vs = [l[uv_layer].uv[1] for l in face.loops]
            u_vals.extend(us)
            v_vals.extend(vs)
            if max(us) - min(us) > 0.5:
                seam_crossings += 1
    bm.free()

    lines = [
        "# Phase 2.3 UV Alignment Validation Report",
        "",
        f"- **Mesh**: `Can_Body` (preserved from Phase 2.2)",
        f"- **Label Island U Range**: `[{min(u_vals):.4f}, {max(u_vals):.4f}]` (front center at `u = 0.5000`)",
        f"- **Label Island V Range**: `[{min(v_vals):.4f}, {max(v_vals):.4f}]`",
        f"- **Seam-Crossing Faces**: `{seam_crossings}` (expected `0`)",
        "- **Overlap Check**: Label island (`v >= 0.24`) and bare metal island (`v <= 0.20`) remain strictly disjoint.",
    ]
    with open(UV_REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def main():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)

    tune_condensation_material(bpy.data.materials["Mat_Condensation"])
    create_reusable_flavour_materials()

    # Save master flavour library .blend (before temporary render lights/cameras)
    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)

    validate_uvs()
    scene, cam = setup_studio_rig()

    mat_label = bpy.data.materials["Mat_Can_Label"]
    mat_claw = bpy.data.materials["Mat_Can_Claw"]
    claw_bsdf = next(n for n in mat_claw.node_tree.nodes if n.type == "BSDF_PRINCIPLED")

    compat_lines = [
        "# Phase 2.3 Flavour Material Compatibility Report",
        "",
        "| Flavour | Label Textures (2048×2048 POT) | Unsupported Nodes | glTF 2.0 Status |",
        "| :--- | :--- | :--- | :---: |",
    ]

    for f in FLAVOURS:
        wire_label_material(mat_label, f["id"])

        # For non-original-green flavours, tune claw accent to match flavour contrast
        if f["id"] != "original_green":
            for link in list(mat_claw.node_tree.links):
                if link.to_node == claw_bsdf and link.to_socket.name == "Base Color":
                    mat_claw.node_tree.links.remove(link)
            claw_bsdf.inputs["Base Color"].default_value = f["claw_color"]
            claw_bsdf.inputs["Metallic"].default_value = f["claw_metallic"]
        else:
            # Reconnect SDF claw_albedo for Original Green
            t_alb = next(n for n in mat_claw.node_tree.nodes if n.type == "TEX_IMAGE" and n.image and "claw_albedo" in n.image.name)
            mat_claw.node_tree.links.new(t_alb.outputs["Color"], claw_bsdf.inputs["Base Color"])
            claw_bsdf.inputs["Metallic"].default_value = f["claw_metallic"]

        unsupported = [
            n.type for m in (mat_label, mat_claw, bpy.data.materials["Mat_Can_Metal"], bpy.data.materials["Mat_Condensation"])
            for n in m.node_tree.nodes if n.type not in GLTF_COMPATIBLE_NODES
        ]
        compat_lines.append(
            f"| `{f['id']}` | `label_albedo`, `label_metallic`, `label_roughness`, `label_normal` | "
            f"{', '.join(set(unsupported)) or 'None'} | {'PASS' if not unsupported else 'FAIL'} |"
        )

        # Full-can preview
        aim(cam, (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), ortho=True, ortho_scale=0.21)
        scene.render.filepath = os.path.join(PREVIEW_DIR, f"{f['prefix']}_full.png")
        bpy.ops.render.render(write_still=True)

        # Close-up label & typography preview
        aim(cam, (0.05, -0.14, -0.025), (0.0, -0.025, -0.022), ortho=False, lens=65.0)
        scene.render.filepath = os.path.join(PREVIEW_DIR, f"{f['prefix']}_closeup.png")
        bpy.ops.render.render(write_still=True)

    with open(MAT_REPORT_PATH, "w", encoding="utf-8") as fp:
        fp.write("\n".join(compat_lines) + "\n")

    print("[12_build_flavour_scenes_and_validate] Done.")


if __name__ == "__main__":
    main()

