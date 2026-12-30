"""
02_create_can_details.py
Adds Can_TopRim, Can_PullTab, Can_Condensation, and Can_ClawEmblem to
blender/source/monster_master_can.blend.
Run with: blender --background --python blender/source/02_create_can_details.py
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLEND_PATH = os.path.join(SCRIPT_DIR, "monster_master_can.blend")

RADIAL_SEGMENTS = 64


def create_lathe_mesh(name: str, profile, segments: int, mat):
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        if r == 0.0:
            rings.append([bm.verts.new((0.0, 0.0, z))])
        else:
            ring = []
            for i in range(segments):
                angle = (2.0 * math.pi * i) / segments
                ring.append(bm.verts.new((r * math.cos(angle), r * math.sin(angle), z)))
            rings.append(ring)

    for idx in range(len(rings) - 1):
        r0 = rings[idx]
        r1 = rings[idx + 1]
        if len(r0) == 1 and len(r1) > 1:
            c = r0[0]
            for i in range(segments):
                bm.faces.new((c, r1[i], r1[(i + 1) % segments]))
        elif len(r0) > 1 and len(r1) == 1:
            c = r1[0]
            for i in range(segments):
                bm.faces.new((r0[i], c, r0[(i + 1) % segments]))
        elif len(r0) > 1 and len(r1) > 1:
            for i in range(segments):
                i_next = (i + 1) % segments
                bm.faces.new((r0[i], r1[i], r1[i_next], r0[i_next]))

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mesh.materials.append(mat)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(35.0)
    return mesh


def create_top_rim(root, mat_metal):
    """
    Top rolled rim + countersink + stamped aluminium lid extending to Z = +0.084 m.
    """
    profile = [
        (0.0000, 0.0786),
        (0.0140, 0.0786),
        # Subtle lid bead step
        (0.0155, 0.0790),
        (0.0185, 0.0790),
        (0.0205, 0.0782),
        # Countersink groove
        (0.0235, 0.0772),
        (0.0252, 0.0775),
        # Inner wall of top rolled rim
        (0.0260, 0.0805),
        (0.0263, 0.0828),
        # Top rolled rim crown (Z = +0.0840)
        (0.0270, 0.0840),
        (0.0278, 0.0840),
        (0.0285, 0.0828),
        (0.0284, 0.0805),
        (0.0276, 0.0786),
        # Underside of lid closing manifold
        (0.0255, 0.0768),
        (0.0235, 0.0766),
        (0.0185, 0.0782),
        (0.0140, 0.0780),
        (0.0000, 0.0780),
    ]
    mesh = create_lathe_mesh("Can_TopRim", profile, RADIAL_SEGMENTS, mat_metal)
    obj = bpy.data.objects.new("Can_TopRim", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def create_pull_tab(root, mat_metal):
    """
    Ergonomic aluminium pull tab with finger-loop cutout, nose, and central rivet boss.
    Local pivot at the rivet hinge (0, 0.002, 0.0793).
    """
    bm = bmesh.new()

    # Outer rim of pull tab (12-point loop) and inner finger-hole cutout (12-point loop)
    outer = [
        (-0.0046, -0.0095),
        (0.0046, -0.0095),
        (0.0064, -0.0055),
        (0.0070, 0.0005),
        (0.0072, 0.0065),
        (0.0062, 0.0115),
        (0.0036, 0.0142),
        (-0.0036, 0.0142),
        (-0.0062, 0.0115),
        (-0.0072, 0.0065),
        (-0.0070, 0.0005),
        (-0.0064, -0.0055),
    ]
    inner = [
        (-0.0024, 0.0025),
        (0.0024, 0.0025),
        (0.0038, 0.0038),
        (0.0044, 0.0065),
        (0.0042, 0.0098),
        (0.0024, 0.0116),
        (0.0000, 0.0120),
        (-0.0024, 0.0116),
        (-0.0042, 0.0098),
        (-0.0044, 0.0065),
        (-0.0038, 0.0038),
        (-0.0024, 0.0025),
    ]
    # Use 12 distinct inner points around the finger hole
    inner = [
        (-0.0022, 0.0024),
        (0.0022, 0.0024),
        (0.0036, 0.0034),
        (0.0042, 0.0056),
        (0.0044, 0.0082),
        (0.0034, 0.0106),
        (0.0014, 0.0118),
        (-0.0014, 0.0118),
        (-0.0034, 0.0106),
        (-0.0044, 0.0082),
        (-0.0042, 0.0056),
        (-0.0036, 0.0034),
    ]

    n = len(outer)
    b_out = [bm.verts.new((x, y, 0.0)) for x, y in outer]
    t_out = [bm.verts.new((x, y, 0.0011)) for x, y in outer]
    b_in = [bm.verts.new((x, y, 0.0)) for x, y in inner]
    t_in = [bm.verts.new((x, y, 0.0011)) for x, y in inner]

    for i in range(n):
        j = (i + 1) % n
        # Top ring face
        bm.faces.new((t_out[i], t_out[j], t_in[j], t_in[i]))
        # Bottom ring face
        bm.faces.new((b_out[j], b_out[i], b_in[i], b_in[j]))
        # Outer wall
        bm.faces.new((b_out[i], b_out[j], t_out[j], t_out[i]))
        # Inner cutout wall
        bm.faces.new((b_in[j], b_in[i], t_in[i], t_in[j]))

    # Solidify the rivet bridge across the middle (y = -0.0045 to +0.0024)
    bridge_pts = [
        (-0.0042, -0.0045),
        (0.0042, -0.0045),
        (0.0042, 0.0024),
        (-0.0042, 0.0024),
    ]
    bb = [bm.verts.new((x, y, 0.0001)) for x, y in bridge_pts]
    bt = [bm.verts.new((x, y, 0.0010)) for x, y in bridge_pts]
    bm.faces.new(list(reversed(bb)))
    bm.faces.new(bt)
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((bb[i], bb[j], bt[j], bt[i]))

    # Central rivet dome at local (0, 0, 0.0010)
    bmesh.ops.create_uvsphere(
        bm,
        u_segments=20,
        v_segments=10,
        radius=0.0021,
        matrix=Matrix.Translation((0.0, 0.0, 0.0010)) @ Matrix.Diagonal((1.0, 1.0, 0.45, 1.0)),
    )

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("Can_PullTab_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mesh.materials.append(mat_metal)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(35.0)

    obj = bpy.data.objects.new("Can_PullTab", mesh)
    obj.parent = root
    obj.location = (0.0, 0.002, 0.0793)
    bpy.context.collection.objects.link(obj)
    return obj


def create_condensation_shell(root, mat_cond):
    """
    Non-overlapping manifold outer condensation shell with 0.00022 m radial clearance
    around the label zone (-0.068 <= z <= +0.053) for Phase 2.2 droplet/normal mapping.
    """
    r_in = 0.03322
    r_out = 0.03336
    profile = [
        (r_in, -0.0680),
        (r_out, -0.0680),
        (r_out, 0.0530),
        (r_in, 0.0530),
        (r_in, -0.0680),
    ]
    mesh = create_lathe_mesh("Can_Condensation", profile, RADIAL_SEGMENTS, mat_cond)
    obj = bpy.data.objects.new("Can_Condensation", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def add_curved_claw_stroke(bm, x_offset: float, z_points, widths, r_base: float, thickness: float):
    """
    Builds a closed manifold jagged claw stroke wrapped onto cylinder radius r_base
    facing -Y (front of can).
    """
    n_pts = len(z_points)
    front_left, front_right = [], []
    back_left, back_right = [], []

    for i in range(n_pts):
        z = z_points[i]
        w = widths[i]
        for target_list, r in ((back_left, r_base), (front_left, r_base + thickness)):
            theta = (x_offset - w * 0.5) / r
            x = r * math.sin(theta)
            y = -r * math.cos(theta)
            target_list.append(bm.verts.new((x, y, z)))
        for target_list, r in ((back_right, r_base), (front_right, r_base + thickness)):
            theta = (x_offset + w * 0.5) / r
            x = r * math.sin(theta)
            y = -r * math.cos(theta)
            target_list.append(bm.verts.new((x, y, z)))

    for i in range(n_pts - 1):
        # Front face (-Y)
        bm.faces.new((front_left[i], front_right[i], front_right[i + 1], front_left[i + 1]))
        # Back face (+Y)
        bm.faces.new((back_right[i], back_left[i], back_left[i + 1], back_right[i + 1]))
        # Left side
        bm.faces.new((back_left[i], front_left[i], front_left[i + 1], back_left[i + 1]))
        # Right side
        bm.faces.new((front_right[i], back_right[i], back_right[i + 1], front_right[i + 1]))

    # Bottom cap & top cap
    bm.faces.new((back_left[0], back_right[0], front_right[0], front_left[0]))
    bm.faces.new((front_left[-1], front_right[-1], back_right[-1], back_left[-1]))


def create_claw_emblem(root, mat_claw):
    """
    Separate 3-claw emblem mesh hugging the front (-Y) cylindrical surface of Can_Body.
    """
    bm = bmesh.new()
    r_base = 0.03340
    thickness = 0.00075

    # Left, center, and right jagged claw strokes
    claws = [
        (
            -0.0085,
            [-0.022, -0.008, 0.006, 0.022, 0.034, 0.042],
            [0.0012, 0.0028, 0.0024, 0.0034, 0.0042, 0.0022],
        ),
        (
            0.0000,
            [-0.028, -0.010, 0.008, 0.026, 0.038, 0.046],
            [0.0014, 0.0032, 0.0027, 0.0038, 0.0046, 0.0024],
        ),
        (
            0.0085,
            [-0.020, -0.006, 0.009, 0.023, 0.035, 0.042],
            [0.0012, 0.0028, 0.0024, 0.0034, 0.0042, 0.0022],
        ),
    ]

    for x_off, z_pts, widths in claws:
        add_curved_claw_stroke(bm, x_off, z_pts, widths, r_base, thickness)

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("Can_ClawEmblem_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mesh.materials.append(mat_claw)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(35.0)

    obj = bpy.data.objects.new("Can_ClawEmblem", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    bpy.ops.wm.open_mainfile(filepath=BLEND_PATH)
    root = bpy.data.objects["Can_Root"]
    mat_metal = bpy.data.materials["Mat_Can_Metal"]
    mat_claw = bpy.data.materials["Mat_Can_Claw"]
    mat_cond = bpy.data.materials["Mat_Condensation"]

    # Remove existing detail objects if re-running script
    for name in ("Can_TopRim", "Can_PullTab", "Can_Condensation", "Can_ClawEmblem"):
        existing = bpy.data.objects.get(name)
        if existing:
            bpy.data.objects.remove(existing, do_unlink=True)

    create_top_rim(root, mat_metal)
    create_pull_tab(root, mat_metal)
    create_condensation_shell(root, mat_cond)
    create_claw_emblem(root, mat_claw)

    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"[02_create_can_details] Updated and saved {BLEND_PATH}")


if __name__ == "__main__":
    main()
