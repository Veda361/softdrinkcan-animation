"""
01_create_can_body.py
Creates the master 500ml Monster Energy can body, material slots, and root hierarchy
in blender/source/monster_master_can.blend.
Run with: blender --background --python blender/source/01_create_can_body.py
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLEND_PATH = os.path.join(SCRIPT_DIR, "monster_master_can.blend")

RADIAL_SEGMENTS = 64


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def get_or_create_material(name: str, base_color, metallic: float, roughness: float, alpha: float = 1.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Alpha" in bsdf.inputs:
        bsdf.inputs["Alpha"].default_value = alpha
    if alpha < 1.0:
        mat.blend_method = "BLEND"
    mat.use_fake_user = True
    return mat


def create_materials():
    mat_label = get_or_create_material(
        "Mat_Can_Label", (0.72, 0.74, 0.76, 1.0), metallic=0.65, roughness=0.35
    )
    mat_metal = get_or_create_material(
        "Mat_Can_Metal", (0.82, 0.84, 0.86, 1.0), metallic=0.95, roughness=0.22
    )
    mat_claw = get_or_create_material(
        "Mat_Can_Claw", (0.18, 0.88, 0.35, 1.0), metallic=0.85, roughness=0.20
    )
    mat_cond = get_or_create_material(
        "Mat_Condensation", (0.92, 0.96, 1.0, 1.0), metallic=0.05, roughness=0.08, alpha=0.25
    )
    return mat_label, mat_metal, mat_claw, mat_cond


def create_can_root():
    root = bpy.data.objects.new("Can_Root", None)
    root.empty_display_type = "PLAIN_AXES"
    root.empty_display_size = 0.04
    root.location = (0.0, 0.0, 0.0)
    bpy.context.collection.objects.link(root)
    return root


def build_can_body_profile():
    """
    Closed manifold rotational profile (radius, z) in metres for a 500ml can:
    - Outer radius: 0.033 m (diameter 0.066 m)
    - Bottom rolled rim: z = -0.084 m
    - Top neck lip (meets Can_TopRim): z = +0.0785 m (Can_TopRim extends to +0.084 m)
    """
    return [
        # Center of concave bottom dome (outer face)
        (0.0000, -0.0735),
        (0.0060, -0.0742),
        (0.0130, -0.0762),
        (0.0195, -0.0792),
        (0.0235, -0.0825),
        # Bottom rolled rim (chime)
        (0.0252, -0.0840),
        (0.0268, -0.0840),
        (0.0280, -0.0828),
        (0.0292, -0.0802),
        (0.0312, -0.0762),
        (0.0326, -0.0725),
        # Main cylindrical body (label zone: z = -0.070 to +0.055)
        (0.0330, -0.0700),
        (0.0330, -0.0400),
        (0.0330, 0.0000),
        (0.0330, 0.0400),
        (0.0330, 0.0550),
        # Curved shoulder
        (0.0327, 0.0585),
        (0.0318, 0.0620),
        (0.0303, 0.0655),
        (0.0285, 0.0688),
        (0.0272, 0.0715),
        # Narrow neck
        (0.0268, 0.0738),
        (0.0268, 0.0765),
        (0.0273, 0.0785),
        # Inner wall thickness (0.0004 m) closing cleanly inside the neck & dome
        (0.0269, 0.0785),
        (0.0264, 0.0765),
        (0.0264, 0.0738),
        (0.0268, 0.0713),
        (0.0298, 0.0650),
        (0.0324, 0.0550),
        (0.0324, -0.0700),
        (0.0280, -0.0800),
        (0.0258, -0.0832),
        (0.0235, -0.0818),
        (0.0130, -0.0755),
        (0.0000, -0.0728),
    ]


def create_can_body(root, mat_label, mat_metal):
    profile = build_can_body_profile()
    bm = bmesh.new()

    rings = []
    for r, z in profile:
        if r == 0.0:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for i in range(RADIAL_SEGMENTS):
                angle = (2.0 * math.pi * i) / RADIAL_SEGMENTS
                x = r * math.cos(angle)
                y = r * math.sin(angle)
                ring.append(bm.verts.new((x, y, z)))
            rings.append(ring)

    # Stitch consecutive rings into quads/tris
    for idx in range(len(rings) - 1):
        r0 = rings[idx]
        r1 = rings[idx + 1]
        if len(r0) == 1 and len(r1) > 1:
            c = r0[0]
            for i in range(RADIAL_SEGMENTS):
                v1 = r1[i]
                v2 = r1[(i + 1) % RADIAL_SEGMENTS]
                bm.faces.new((c, v1, v2))
        elif len(r0) > 1 and len(r1) == 1:
            c = r1[0]
            for i in range(RADIAL_SEGMENTS):
                v1 = r0[i]
                v2 = r0[(i + 1) % RADIAL_SEGMENTS]
                bm.faces.new((v1, c, v2))
        elif len(r0) > 1 and len(r1) > 1:
            for i in range(RADIAL_SEGMENTS):
                i_next = (i + 1) % RADIAL_SEGMENTS
                bm.faces.new((r0[i], r1[i], r1[i_next], r0[i_next]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    # Create cylindrical UVs on the outer label zone (-0.070 <= z <= 0.055)
    uv_layer = bm.loops.layers.uv.new("UVMap")
    z_min_label = -0.0700
    z_max_label = 0.0550
    label_height = z_max_label - z_min_label

    for face in bm.faces:
        center = face.calc_center_median()
        radial_dist = math.hypot(center.x, center.y)
        is_outer_label = (
            radial_dist > 0.0327
            and z_min_label - 0.0005 <= center.z <= z_max_label + 0.0005
        )
        # Slot 0 = Mat_Can_Label, Slot 1 = Mat_Can_Metal
        face.material_index = 0 if is_outer_label else 1

        for loop in face.loops:
            co = loop.vert.co
            # Front (-Y) centered at u = 0.5
            theta = math.atan2(co.x, -co.y)
            u = (theta + math.pi) / (2.0 * math.pi)
            v = (co.z - z_min_label) / label_height
            loop[uv_layer].uv = (u, max(0.0, min(1.0, v)))

    mesh = bpy.data.meshes.new("Can_Body_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mesh.materials.append(mat_label)
    mesh.materials.append(mat_metal)

    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(35.0)

    obj = bpy.data.objects.new("Can_Body", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    clear_scene()
    mat_label, mat_metal, _, _ = create_materials()
    root = create_can_root()
    create_can_body(root, mat_label, mat_metal)
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"[01_create_can_body] Saved {BLEND_PATH}")


if __name__ == "__main__":
    main()
