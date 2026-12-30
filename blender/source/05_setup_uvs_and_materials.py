"""
05_setup_uvs_and_materials.py
Loads Phase 2.1 monster_master_can.blend, refines UVs without altering geometry,
builds glTF-2.0-compatible Principled BSDF materials referencing blender/textures/,
and saves blender/source/monster_master_can_pbr.blend.
"""

import math
import os
import bpy
import bmesh

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can.blend")
OUT_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr.blend")
TEX_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "textures"))


def unwrap_can_body_clean():
    """
    Deterministic, seam-split, zero-overlap UV layout on Can_Body:
    - Label zone (Mat_Can_Label, slot 0): u in [0.02, 0.98], v in [0.24, 0.98]
      with front (-Y) centered at u = 0.50 and seam cleanly split at +Y.
    - Bare metal faces (Mat_Can_Metal, slot 1): packed into v in [0.02, 0.20]
      with zero overlap with the label island.
    """
    obj = bpy.data.objects["Can_Body"]
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    uv_layer = bm.loops.layers.uv.get("UVMap") or bm.loops.layers.uv.new("UVMap")

    z_min_label = -0.0700
    z_max_label = 0.0550
    label_h = z_max_label - z_min_label

    z_min_can = -0.0840
    z_max_can = 0.0785
    can_h = z_max_can - z_min_can

    for face in bm.faces:
        # Compute unwrapped angles per loop to avoid seam wrap-around across +Y
        angles = []
        for loop in face.loops:
            co = loop.vert.co
            theta = math.atan2(co.x, -co.y)  # 0 at -Y (front), +-pi at +Y (back seam)
            angles.append(theta)

        # If face straddles the +-pi seam, shift negative angles by +2*pi
        span = max(angles) - min(angles)
        if span > math.pi:
            angles = [a + 2.0 * math.pi if a < 0.0 else a for a in angles]

        is_label = face.material_index == 0
        for loop, theta in zip(face.loops, angles):
            co = loop.vert.co
            u_norm = (theta + math.pi) / (2.0 * math.pi)
            if is_label:
                u = 0.02 + 0.96 * u_norm
                v_norm = max(0.0, min(1.0, (co.z - z_min_label) / label_h))
                v = 0.24 + 0.74 * v_norm
            else:
                u = 0.02 + 0.96 * u_norm
                v_norm = max(0.0, min(1.0, (co.z - z_min_can) / can_h))
                v = 0.02 + 0.18 * v_norm
            loop[uv_layer].uv = (u, v)

    bm.to_mesh(obj.data)
    bm.free()


def unwrap_cylindrical_simple(obj_name: str, z_min: float, z_max: float, u_tile: float = 1.0, v_tile: float = 1.0):
    obj = bpy.data.objects[obj_name]
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    uv_layer = bm.loops.layers.uv.get("UVMap") or bm.loops.layers.uv.new("UVMap")
    h = max(z_max - z_min, 1e-6)

    for face in bm.faces:
        angles = [math.atan2(l.vert.co.x, -l.vert.co.y) for l in face.loops]
        if max(angles) - min(angles) > math.pi:
            angles = [a + 2.0 * math.pi if a < 0.0 else a for a in angles]
        for loop, theta in zip(face.loops, angles):
            u = ((theta + math.pi) / (2.0 * math.pi)) * u_tile
            v = ((loop.vert.co.z - z_min) / h) * v_tile
            loop[uv_layer].uv = (u, v)

    bm.to_mesh(obj.data)
    bm.free()


def load_image(filename: str, colorspace: str = "sRGB"):
    path = os.path.join(TEX_DIR, filename)
    img = bpy.data.images.load(path, check_existing=True)
    img.colorspace_settings.name = colorspace
    return img


def clear_material_nodes(mat):
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (400, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (100, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return nt, bsdf


def add_tex_node(nt, img, loc, uv_output):
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    tex.location = loc
    nt.links.new(uv_output, tex.inputs["Vector"])
    return tex


def build_metal_material():
    mat = bpy.data.materials["Mat_Can_Metal"]
    nt, bsdf = clear_material_nodes(mat)

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-700, 0)
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.location = (-500, 0)
    mapping.inputs["Scale"].default_value = (4.0, 4.0, 1.0)
    nt.links.new(uv.outputs["UV"], mapping.inputs["Vector"])

    tex_alb = add_tex_node(nt, load_image("metal_brushed_albedo.png", "sRGB"), (-250, 260), mapping.outputs["Vector"])
    tex_rgh = add_tex_node(nt, load_image("metal_brushed_roughness.png", "Non-Color"), (-250, 0), mapping.outputs["Vector"])
    tex_nrm = add_tex_node(nt, load_image("metal_brushed_normal.png", "Non-Color"), (-250, -260), mapping.outputs["Vector"])

    nrm_map = nt.nodes.new("ShaderNodeNormalMap")
    nrm_map.location = (-20, -260)
    nrm_map.inputs["Strength"].default_value = 0.25
    nt.links.new(tex_nrm.outputs["Color"], nrm_map.inputs["Color"])

    bsdf.inputs["Metallic"].default_value = 0.94
    nt.links.new(tex_alb.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex_rgh.outputs["Color"], bsdf.inputs["Roughness"])
    nt.links.new(nrm_map.outputs["Normal"], bsdf.inputs["Normal"])


def build_label_material():
    mat = bpy.data.materials["Mat_Can_Label"]
    nt, bsdf = clear_material_nodes(mat)

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-600, 0)

    tex_alb = add_tex_node(nt, load_image("label_base_albedo.png", "sRGB"), (-260, 320), uv.outputs["UV"])
    tex_met = add_tex_node(nt, load_image("label_base_metallic.png", "Non-Color"), (-260, 80), uv.outputs["UV"])
    tex_rgh = add_tex_node(nt, load_image("label_base_roughness.png", "Non-Color"), (-260, -160), uv.outputs["UV"])
    tex_nrm = add_tex_node(nt, load_image("label_base_normal.png", "Non-Color"), (-260, -400), uv.outputs["UV"])

    nrm_map = nt.nodes.new("ShaderNodeNormalMap")
    nrm_map.location = (-20, -400)
    nrm_map.inputs["Strength"].default_value = 0.20
    nt.links.new(tex_nrm.outputs["Color"], nrm_map.inputs["Color"])

    nt.links.new(tex_alb.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex_met.outputs["Color"], bsdf.inputs["Metallic"])
    nt.links.new(tex_rgh.outputs["Color"], bsdf.inputs["Roughness"])
    nt.links.new(nrm_map.outputs["Normal"], bsdf.inputs["Normal"])


def build_claw_material():
    mat = bpy.data.materials["Mat_Can_Claw"]
    nt, bsdf = clear_material_nodes(mat)

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-600, 0)
    tex_rgh = add_tex_node(nt, load_image("metal_brushed_roughness.png", "Non-Color"), (-260, 0), uv.outputs["UV"])

    bsdf.inputs["Base Color"].default_value = (0.16, 0.86, 0.32, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.88
    nt.links.new(tex_rgh.outputs["Color"], bsdf.inputs["Roughness"])


def build_condensation_material():
    mat = bpy.data.materials["Mat_Condensation"]
    nt, bsdf = clear_material_nodes(mat)
    mat.blend_method = "BLEND"

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-600, 0)

    tex_alb = add_tex_node(nt, load_image("condensation_albedo.png", "sRGB"), (-260, 260), uv.outputs["UV"])
    tex_rgh = add_tex_node(nt, load_image("condensation_roughness.png", "Non-Color"), (-260, 0), uv.outputs["UV"])
    tex_nrm = add_tex_node(nt, load_image("condensation_normal.png", "Non-Color"), (-260, -260), uv.outputs["UV"])

    nrm_map = nt.nodes.new("ShaderNodeNormalMap")
    nrm_map.location = (-20, -260)
    nrm_map.inputs["Strength"].default_value = 1.0
    nt.links.new(tex_nrm.outputs["Color"], nrm_map.inputs["Color"])

    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["IOR"].default_value = 1.333
    nt.links.new(tex_alb.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex_alb.outputs["Alpha"], bsdf.inputs["Alpha"])
    nt.links.new(tex_rgh.outputs["Color"], bsdf.inputs["Roughness"])
    nt.links.new(nrm_map.outputs["Normal"], bsdf.inputs["Normal"])


def main():
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)

    unwrap_can_body_clean()
    unwrap_cylindrical_simple("Can_TopRim", 0.0766, 0.0840, u_tile=2.0, v_tile=1.0)
    unwrap_cylindrical_simple("Can_PullTab", -0.001, 0.003, u_tile=1.0, v_tile=1.0)
    unwrap_cylindrical_simple("Can_Condensation", -0.0680, 0.0530, u_tile=2.0, v_tile=1.5)
    unwrap_cylindrical_simple("Can_ClawEmblem", -0.028, 0.046, u_tile=1.0, v_tile=1.0)

    build_metal_material()
    build_label_material()
    build_claw_material()
    build_condensation_material()

    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
    print(f"[05_setup_uvs_and_materials] Saved {OUT_BLEND}")


if __name__ == "__main__":
    main()

