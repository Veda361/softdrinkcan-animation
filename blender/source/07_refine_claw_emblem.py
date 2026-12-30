"""
07_refine_claw_emblem.py
Loads Phase 2.2 monster_master_can_pbr.blend, replaces Can_ClawEmblem with an
original, detailed three-claw-inspired beveled mesh wrapped cleanly to the front (-Y)
of the can, refines Mat_Can_Claw for rich saturated contrast + glTF 2.0 compatibility,
and saves blender/source/monster_master_can_pbr_v2.blend.
"""

import math
import os
import bpy
import bmesh

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr.blend")
OUT_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v2.blend")


def get_claw_contours():
    """
    Returns 3 original, aggressive claw-shaped 2D contours in (x_arc_m, z_m)
    ordered counter-clockwise.
    Span: roughly X in [-0.0175, +0.0175] m, Z in [-0.030, +0.044] m.
    """
    # Left claw: flared hooked crown on top-left, jagged outer/inner tears, sharp bottom fang
    left_claw = [
        (-0.0086, -0.0250),  # sharp bottom tip
        (-0.0078, -0.0160),
        (-0.0072, -0.0070),
        (-0.0076,  0.0010),  # inward notch
        (-0.0068,  0.0095),
        (-0.0073,  0.0185),
        (-0.0066,  0.0265),
        (-0.0072,  0.0335),
        (-0.0065,  0.0390),  # top-right of crown
        (-0.0092,  0.0415),  # crown peak
        (-0.0155,  0.0432),  # flared upper-left hook tip
        (-0.0132,  0.0378),  # hook underside
        (-0.0112,  0.0365),
        (-0.0122,  0.0285),  # jagged outer tear
        (-0.0110,  0.0210),
        (-0.0118,  0.0120),
        (-0.0108,  0.0035),
        (-0.0114, -0.0050),
        (-0.0102, -0.0135),
        (-0.0096, -0.0205),
    ]

    # Center claw: tallest, commanding central slash with asymmetric serrations
    center_claw = [
        (-0.0002, -0.0315),  # lowest sharp fang tip
        ( 0.0010, -0.0210),
        ( 0.0020, -0.0105),
        ( 0.0015, -0.0015),  # serration notch
        ( 0.0026,  0.0080),
        ( 0.0021,  0.0175),
        ( 0.0030,  0.0275),
        ( 0.0025,  0.0360),
        ( 0.0038,  0.0428),  # top-right crown tip
        ( 0.0002,  0.0445),  # crown apex
        (-0.0052,  0.0418),  # upper-left shoulder
        (-0.0034,  0.0362),
        (-0.0026,  0.0285),
        (-0.0034,  0.0195),  # left-side jagged notch
        (-0.0024,  0.0100),
        (-0.0030,  0.0005),
        (-0.0020, -0.0095),
        (-0.0022, -0.0190),
        (-0.0012, -0.0260),
    ]

    # Right claw: dynamic rightward upper flare, crisp taper
    right_claw = [
        ( 0.0088, -0.0235),  # sharp bottom tip
        ( 0.0102, -0.0150),
        ( 0.0110, -0.0060),
        ( 0.0104,  0.0030),
        ( 0.0116,  0.0125),
        ( 0.0110,  0.0215),
        ( 0.0122,  0.0305),
        ( 0.0116,  0.0372),
        ( 0.0162,  0.0420),  # flared upper-right hook tip
        ( 0.0118,  0.0425),
        ( 0.0074,  0.0398),  # crown inner peak
        ( 0.0066,  0.0345),
        ( 0.0076,  0.0260),
        ( 0.0068,  0.0170),  # inner jagged notch
        ( 0.0078,  0.0080),
        ( 0.0070, -0.0010),
        ( 0.0078, -0.0100),
        ( 0.0076, -0.0175),
    ]

    return [left_claw, center_claw, right_claw]


def build_single_claw_bmesh(contour, relief: float = 0.00048, bevel_offset: float = 0.00010):
    """
    Builds a closed manifold, beveled 3D claw piece in flat (x_arc, y_relief, z) space.
    """
    bm = bmesh.new()
    verts = [bm.verts.new((x, 0.0, z)) for x, z in contour]
    edges = []
    n = len(verts)
    for i in range(n):
        edges.append(bm.edges.new((verts[i], verts[(i + 1) % n])))

    # Triangulate 2D interior cleanly
    bmesh.ops.triangle_fill(bm, edges=edges, use_beauty=True)

    # Extrude along +Y (which maps to outward radial relief)
    geom = list(bm.faces) + list(bm.edges) + list(bm.verts)
    ret = bmesh.ops.extrude_face_region(bm, geom=geom)
    extruded_verts = [g for g in ret["geom"] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=extruded_verts, vec=(0.0, relief, 0.0))

    # Bevel the front (raised) perimeter edges for crisp specular catchlights
    front_perimeter_edges = [
        e for e in bm.edges
        if all(abs(v.co.y - relief) < 1e-6 for v in e.verts) and e.is_boundary is False
        and sum(1 for f in e.link_faces if abs(f.normal.y) < 0.5) == 1
        and sum(1 for f in e.link_faces if f.normal.y > 0.5) == 1
    ]
    if front_perimeter_edges:
        bmesh.ops.bevel(
            bm,
            geom=front_perimeter_edges,
            offset=bevel_offset,
            segments=2,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def wrap_bmesh_to_cylinder(bm, r_base: float = 0.03338):
    """
    Wraps flat (x_arc, y_relief, z) coordinates onto cylinder radius r_base facing -Y.
    """
    for v in bm.verts:
        x_arc, y_relief, z = v.co.x, v.co.y, v.co.z
        r = r_base + y_relief
        theta = x_arc / r_base
        v.co.x = r * math.sin(theta)
        v.co.y = -r * math.cos(theta)
        v.co.z = z

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)


def assign_planar_uvs(bm):
    uv_layer = bm.loops.layers.uv.get("UVMap") or bm.loops.layers.uv.new("UVMap")
    x_min, x_max = -0.018, 0.018
    z_min, z_max = -0.033, 0.046
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = (co.x - x_min) / (x_max - x_min)
            v = (co.z - z_min) / (z_max - z_min)
            loop[uv_layer].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))


def rebuild_claw_emblem(root, mat_claw):
    existing = bpy.data.objects.get("Can_ClawEmblem")
    if existing:
        bpy.data.objects.remove(existing, do_unlink=True)

    combined = bmesh.new()
    for contour in get_claw_contours():
        piece = build_single_claw_bmesh(contour, relief=0.00048, bevel_offset=0.00009)
        wrap_bmesh_to_cylinder(piece, r_base=0.03338)
        # Merge piece into combined bmesh
        temp_mesh = bpy.data.meshes.new("_tmp_claw")
        piece.to_mesh(temp_mesh)
        piece.free()
        combined.from_mesh(temp_mesh)
        bpy.data.meshes.remove(temp_mesh)

    bmesh.ops.recalc_face_normals(combined, faces=combined.faces)
    assign_planar_uvs(combined)

    mesh = bpy.data.meshes.new("Can_ClawEmblem_Mesh")
    combined.to_mesh(mesh)
    combined.free()

    mesh.materials.append(mat_claw)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(38.0)

    obj = bpy.data.objects.new("Can_ClawEmblem", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def refine_claw_material(mat_claw):
    """
    Configures Mat_Can_Claw for rich saturated emerald/acid green,
    subtle metallic sheen, controlled emissive lift, and 100% glTF 2.0 compatibility.
    """
    mat_claw.use_nodes = True
    nt = mat_claw.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (400, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (100, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-500, 0)
    tex_rgh = nt.nodes.new("ShaderNodeTexImage")
    tex_rgh.location = (-240, 0)
    tex_rgh.image = bpy.data.images.get("metal_brushed_roughness.png")
    nt.links.new(uv.outputs["UV"], tex_rgh.inputs["Vector"])

    # Rich saturated green that stays punchy under neutral studio lighting
    bsdf.inputs["Base Color"].default_value = (0.025, 0.56, 0.045, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.36
    nt.links.new(tex_rgh.outputs["Color"], bsdf.inputs["Roughness"])

    if "Emission" in bsdf.inputs:
        bsdf.inputs["Emission"].default_value = (0.03, 0.42, 0.04, 1.0)
    if "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Strength"].default_value = 0.22


def main():
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)
    root = bpy.data.objects["Can_Root"]
    mat_claw = bpy.data.materials["Mat_Can_Claw"]

    refine_claw_material(mat_claw)
    rebuild_claw_emblem(root, mat_claw)

    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
    print(f"[07_refine_claw_emblem] Saved {OUT_BLEND}")


if __name__ == "__main__":
    main()

