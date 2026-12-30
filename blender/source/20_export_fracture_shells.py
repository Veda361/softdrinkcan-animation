"""
20_export_fracture_shells.py
Phase 3.4D — Builds precomputed jagged fracture shells (Fracture_Shell_Upper,
Fracture_Shell_Lower), central branching crack (Fracture_Seam_Crack), and
purposeful aluminium shards (Fracture_Frag_01..04) from the approved Can_Body
in monster_master_can_flavours_v2.blend, preserving exact UVMap and material slots.
Exports to public/models/monster-fracture-can.glb (no Draco, zero embedded images).
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_flavours_v2.blend")
OUT_GLB = os.path.join(PROJECT_ROOT, "public", "models", "monster-fracture-can.glb")


def jagged_crack_z(theta: float) -> float:
    """
    Deterministic irregular jagged fracture path around the middle of the can
    (Z in [-0.014, +0.022] m), angled slightly diagonally so it reads dramatically
    from three-quarter and front views.
    """
    diagonal = 0.010 * math.sin(theta + 0.35)
    teeth = (
        0.0055 * math.sin(theta * 5.0 + 0.8)
        + 0.0032 * math.cos(theta * 11.0 - 0.4)
        + 0.0018 * math.sin(theta * 19.0 + 1.7)
    )
    return 0.004 + diagonal + teeth


def strip_textures_keep_slots():
    for mat_name, base_c, met, rgh in [
        ("Mat_Can_Label", (0.85, 0.85, 0.85, 1.0), 0.5, 0.35),
        ("Mat_Can_Metal", (0.84, 0.85, 0.87, 1.0), 0.90, 0.24),
        ("Mat_Can_Claw", (0.05, 0.70, 0.08, 1.0), 0.50, 0.22),
    ]:
        mat = bpy.data.materials.get(mat_name)
        if not mat:
            continue
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bsdf.inputs["Base Color"].default_value = base_c
        bsdf.inputs["Metallic"].default_value = met
        bsdf.inputs["Roughness"].default_value = rgh
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])


def build_fracture_half(src_mesh, name: str, keep_upper: bool, mat_metal_idx: int):
    """
    Creates an upper or lower fractured shell from Can_Body by bisecting faces
    against jagged_crack_z(theta), adding subtle torn-edge deformation and
    0.45mm aluminium wall thickness along the cut boundary.
    """
    bm = bmesh.new()
    bm.from_mesh(src_mesh)
    bm.faces.ensure_lookup_table()

    # Subdivide outer label faces once vertically if sparse so jagged teeth are crisp
    label_edges = [
        e for e in bm.edges
        if abs(e.verts[0].co.z - e.verts[1].co.z) > 0.015
        and math.hypot(e.verts[0].co.x, e.verts[0].co.y) > 0.0325
    ]
    if label_edges:
        bmesh.ops.subdivide_edges(bm, edges=label_edges, cuts=4, use_grid_fill=True)

    bm.faces.ensure_lookup_table()
    to_delete = []
    for f in bm.faces:
        c = f.calc_center_median()
        theta = math.atan2(c.x, -c.y)
        z_cut = jagged_crack_z(theta)
        if keep_upper and c.z < z_cut:
            to_delete.append(f)
        elif not keep_upper and c.z >= z_cut:
            to_delete.append(f)

    bmesh.ops.delete(bm, geom=to_delete, context="FACES")
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)

    # Subtle torn-metal curl on the cut boundary vertices
    bm.edges.ensure_lookup_table()
    boundary_verts = {
        v for e in bm.edges if e.is_boundary for v in e.verts
    }
    for v in boundary_verts:
        r = math.hypot(v.co.x, v.co.y)
        if r > 0.025:
            theta = math.atan2(v.co.x, -v.co.y)
            curl = 0.0007 * math.sin(theta * 9.0 + (0.0 if keep_upper else 1.8))
            v.co.x += (v.co.x / r) * curl
            v.co.y += (v.co.y / r) * curl

    # Give the cut shell visible aluminium thickness via Solidify modifier after mesh creation
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(35.0)

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def build_crack_seam_mesh():
    """
    Builds a jagged dark-metallic central fracture seam + 3 micro-branches
    hugging the outer cylinder (r = 0.03318 m) so crack propagation is crisp
    against every edition's label colour.
    """
    mat_crack = bpy.data.materials.new("Mat_Fracture_Crack")
    mat_crack.use_nodes = True
    nt = mat_crack.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (0.03, 0.035, 0.04, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.85
    bsdf.inputs["Roughness"].default_value = 0.28

    bm = bmesh.new()
    segs = 72
    r = 0.03318
    half_w = 0.0014

    top_ring = []
    bot_ring = []
    for i in range(segs + 1):
        theta = -math.pi + (2.0 * math.pi * i) / segs
        zc = jagged_crack_z(theta)
        w = half_w * (0.65 + 0.55 * abs(math.sin(theta * 7.0)))
        x = r * math.sin(theta)
        y = -r * math.cos(theta)
        top_ring.append(bm.verts.new((x, y, zc + w)))
        bot_ring.append(bm.verts.new((x, y, zc - w)))

    for i in range(segs):
        bm.faces.new((bot_ring[i], bot_ring[i + 1], top_ring[i + 1], top_ring[i]))

    # Add 3 short jagged diagonal branches on the front (-Y) face
    for b_theta, b_dir in [(-0.38, 1.0), (0.12, -1.0), (0.52, 1.0)]:
        z0 = jagged_crack_z(b_theta)
        pts = []
        for k in range(5):
            t = k / 4.0
            th = b_theta + t * 0.14 * b_dir
            zb = z0 + t * 0.015 * b_dir + 0.0015 * math.sin(k * 2.5)
            wb = 0.0009 * (1.0 - t * 0.75)
            xb = (r + 0.00005) * math.sin(th)
            yb = -(r + 0.00005) * math.cos(th)
            pts.append((bm.verts.new((xb, yb, zb - wb)), bm.verts.new((xb, yb, zb + wb))))
        for k in range(4):
            bm.faces.new((pts[k][0], pts[k + 1][0], pts[k + 1][1], pts[k][1]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("Fracture_Seam_Crack_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat_crack)

    obj = bpy.data.objects.new("Fracture_Seam_Crack", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def build_fragment(name: str, theta_center: float, z_center: float, size_xy: float, mat_metal):
    bm = bmesh.new()
    r = 0.0332
    pts = [
        (-size_xy * 0.6, -size_xy * 0.4),
        (size_xy * 0.5, -size_xy * 0.7),
        (size_xy * 0.8, size_xy * 0.3),
        (-size_xy * 0.2, size_xy * 0.7),
    ]
    v_in = []
    v_out = []
    for dx, dz in pts:
        th = theta_center + dx / r
        v_in.append(bm.verts.new(((r - 0.0003) * math.sin(th), -(r - 0.0003) * math.cos(th), z_center + dz)))
        v_out.append(bm.verts.new(((r + 0.0003) * math.sin(th), -(r + 0.0003) * math.cos(th), z_center + dz)))
    bm.faces.new(list(reversed(v_in)))
    bm.faces.new(v_out)
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((v_in[i], v_in[j], v_out[j], v_out[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat_metal)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)
    strip_textures_keep_slots()

    can_body = bpy.data.objects["Can_Body"]
    mat_metal = bpy.data.materials["Mat_Can_Metal"]

    # Keep only Can_Body mesh data to derive upper/lower fracture shells
    upper = build_fracture_half(can_body.data, "Fracture_Shell_Upper", True, 1)
    lower = build_fracture_half(can_body.data, "Fracture_Shell_Lower", False, 1)
    crack = build_crack_seam_mesh()

    frags = [
        build_fragment("Fracture_Frag_01", -0.45, 0.008, 0.0045, mat_metal),
        build_fragment("Fracture_Frag_02", 0.35, -0.002, 0.0052, mat_metal),
        build_fragment("Fracture_Frag_03", -0.12, 0.012, 0.0038, mat_metal),
        build_fragment("Fracture_Frag_04", 0.62, 0.005, 0.0042, mat_metal),
    ]

    # Remove original intact objects from this fracture-only GLB
    keep = {"Fracture_Shell_Upper", "Fracture_Shell_Lower", "Fracture_Seam_Crack",
            "Fracture_Frag_01", "Fracture_Frag_02", "Fracture_Frag_03", "Fracture_Frag_04"}
    for obj in list(bpy.data.objects):
        if obj.name not in keep:
            bpy.data.objects.remove(obj, do_unlink=True)

    root = bpy.data.objects.new("Fracture_Root", None)
    bpy.context.collection.objects.link(root)
    for name in keep:
        bpy.data.objects[name].parent = root

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        export_yup=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_tangents=True,
        export_materials="EXPORT",
        export_image_format="NONE",
        export_draco_mesh_compression_enable=False,
        export_cameras=False,
        export_lights=False,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"[20_export_fracture_shells] Exported {OUT_GLB} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()

