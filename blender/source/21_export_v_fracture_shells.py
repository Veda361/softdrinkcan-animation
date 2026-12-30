"""
21_export_v_fracture_shells.py
Phase 3.6 — Refined Google-Flow-aligned Y-split fracture geometry:
  - Sharp multi-frequency jagged triangular teeth along waist & vertical tears
  - Can_TopRim split & joined/parented into UpperLeft and UpperRight shells
    so the metallic rim peels naturally with each half (no floating intact rim)
  - 0.85mm Solidify inner aluminium thickness + subtle outward torn-edge curl
  - Subtle attached/semi-peeling tear tabs (Fracture_Frag_01..04)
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


def tri_wave(x: float) -> float:
    """Sharp triangle wave in [-1, 1] for crisp jagged metal teeth."""
    return 2.0 * abs(2.0 * (x / (2.0 * math.pi) - math.floor(x / (2.0 * math.pi) + 0.5))) - 1.0


def waist_crack_z(theta: float) -> float:
    """
    Sharp, irregular jagged waist fracture around Z = -0.008 m, dipping
    at the front to form a dramatic V-crater for the liquid splash crown.
    """
    v_dip = -0.013 * math.cos(theta)
    teeth = (
        0.0055 * tri_wave(theta * 5.0 + 0.7)
        + 0.0034 * tri_wave(theta * 11.0 - 0.5)
        + 0.0018 * math.sin(theta * 19.0 + 1.4)
    )
    return -0.008 + v_dip + teeth


def vertical_crack_x(z: float, is_front: bool) -> float:
    """Sharp jagged vertical tear down the front & back of the upper can."""
    sign = 1.0 if is_front else -1.0
    return sign * (
        0.0042 * tri_wave(z * 95.0 + 0.5)
        + 0.0024 * tri_wave(z * 210.0 - 0.9)
        + 0.0012 * math.sin(z * 380.0 + 1.8)
    )


def strip_textures_keep_slots():
    for mat_name, base_c, met, rgh in [
        ("Mat_Can_Label", (0.85, 0.85, 0.85, 1.0), 0.45, 0.32),
        ("Mat_Can_Metal", (0.88, 0.89, 0.91, 1.0), 0.92, 0.22),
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


def build_shell_piece(src_mesh, name: str, mode: str, hinge_z: float = 0.0):
    bm = bmesh.new()
    bm.from_mesh(src_mesh)
    bm.faces.ensure_lookup_table()

    tall_edges = [
        e for e in bm.edges
        if abs(e.verts[0].co.z - e.verts[1].co.z) > 0.012
        and math.hypot(e.verts[0].co.x, e.verts[0].co.y) > 0.032
    ]
    if tall_edges:
        bmesh.ops.subdivide_edges(bm, edges=tall_edges, cuts=7, use_grid_fill=True)

    seam_edges = [
        e for e in bm.edges
        if abs(e.verts[0].co.x) < 0.018 and abs(e.verts[1].co.x) < 0.018
        and abs(e.verts[0].co.x - e.verts[1].co.x) > 0.002
        and math.hypot(e.verts[0].co.x, e.verts[0].co.y) > 0.032
    ]
    if seam_edges:
        bmesh.ops.subdivide_edges(bm, edges=seam_edges, cuts=4, use_grid_fill=True)

    bm.faces.ensure_lookup_table()
    to_delete = []
    for f in bm.faces:
        c = f.calc_center_median()
        theta = math.atan2(c.x, -c.y)
        z_cut = waist_crack_z(theta)
        is_lower = c.z < z_cut

        if mode == "lower":
            if not is_lower:
                to_delete.append(f)
        else:
            if is_lower:
                to_delete.append(f)
            else:
                x_cut = vertical_crack_x(c.z, c.y <= 0.0)
                if mode == "upper_left" and c.x >= x_cut:
                    to_delete.append(f)
                elif mode == "upper_right" and c.x < x_cut:
                    to_delete.append(f)

    bmesh.ops.delete(bm, geom=to_delete, context="FACES")
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)

    # Realistic outward torn-metal curl along the cut boundary
    bm.edges.ensure_lookup_table()
    boundary_verts = {v for e in bm.edges if e.is_boundary for v in e.verts}
    for v in boundary_verts:
        r = math.hypot(v.co.x, v.co.y)
        if r > 0.025:
            theta = math.atan2(v.co.x, -v.co.y)
            phase = 0.0 if mode == "lower" else (1.3 if mode == "upper_left" else 2.7)
            curl = 0.0016 * (0.4 + 0.6 * math.sin(theta * 11.0 + v.co.z * 90.0 + phase))
            v.co.x += (v.co.x / r) * curl
            v.co.y += (v.co.y / r) * curl

    if abs(hinge_z) > 1e-6:
        for v in bm.verts:
            v.co.z -= hinge_z

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(38.0)

    obj = bpy.data.objects.new(name, mesh)
    obj.location = (0.0, 0.0, hinge_z)
    bpy.context.collection.objects.link(obj)
    return obj


def build_split_top_rim(src_rim, name: str, is_left: bool, hinge_z: float):
    """Splits Can_TopRim along the vertical tear so each half rides with its upper shell."""
    bm = bmesh.new()
    bm.from_mesh(src_rim.data)
    bm.faces.ensure_lookup_table()

    to_delete = []
    for f in bm.faces:
        c = f.calc_center_median() + src_rim.location
        x_cut = vertical_crack_x(c.z, c.y <= 0.0)
        if is_left and c.x >= x_cut:
            to_delete.append(f)
        elif not is_left and c.x < x_cut:
            to_delete.append(f)

    bmesh.ops.delete(bm, geom=to_delete, context="FACES")
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)

    for v in bm.verts:
        v.co += src_rim.location
        v.co.z -= hinge_z

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(38.0)

    obj = bpy.data.objects.new(name, mesh)
    for m in src_rim.data.materials:
        obj.data.materials.append(m)
    bpy.context.collection.objects.link(obj)
    return obj


def add_solidify_thickness(obj, metal_slot_idx: int):
    mod = obj.modifiers.new(name="AluThickness", type="SOLIDIFY")
    mod.thickness = 0.00085
    mod.offset = -1.0
    mod.use_rim = True
    mod.material_offset = metal_slot_idx
    mod.material_offset_rim = metal_slot_idx
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def build_y_crack_seam_mesh():
    bm = bmesh.new()
    r = 0.03345

    def add_ribbon(pts, half_w_base):
        prev_l = None
        prev_r = None
        n = len(pts)
        for i, p in enumerate(pts):
            taper = math.sin((i / max(1, n - 1)) * math.pi)
            hw = half_w_base * (0.22 + 0.78 * taper)
            normal = Vector((p.x, p.y, 0.0)).normalized()
            tangent = (pts[i + 1] - p).normalized() if i < n - 1 else (p - pts[i - 1]).normalized()
            side = normal.cross(tangent).normalized()
            vl = bm.verts.new(p + side * hw)
            vr = bm.verts.new(p - side * hw)
            if prev_l is not None:
                bm.faces.new((prev_l, prev_r, vr, vl))
            prev_l, prev_r = vl, vr

    waist_pts = []
    steps = 72
    for i in range(steps + 1):
        theta = -math.pi * 0.65 + (math.pi * 1.30) * (i / steps)
        z = waist_crack_z(theta)
        waist_pts.append(Vector((r * math.sin(theta), -r * math.cos(theta), z)))
    add_ribbon(waist_pts, 0.0013)

    vert_pts = []
    v_steps = 40
    z0 = waist_crack_z(0.0)
    z1 = 0.064
    for i in range(v_steps + 1):
        z = z0 + (z1 - z0) * (i / v_steps)
        x = vertical_crack_x(z, True)
        y = -math.sqrt(max(0.0, r * r - x * x))
        vert_pts.append(Vector((x, y, z)))
    add_ribbon(vert_pts, 0.0014)

    branches = [
        (0.00, 0.002, 0.58, 0.036),
        (0.00, 0.002, -0.60, 0.034),
        (0.24, -0.008, 0.52, -0.028),
        (-0.26, -0.008, -0.54, -0.026),
    ]
    for t0, z_start, dt, dz in branches:
        b_pts = []
        for k in range(16):
            u = k / 15.0
            th = t0 + dt * u + 0.035 * tri_wave(u * 12.0)
            zb = z_start + dz * u + 0.0018 * tri_wave(u * 10.0)
            b_pts.append(Vector((r * math.sin(th), -r * math.cos(th), zb)))
        add_ribbon(b_pts, 0.00085)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("Fracture_Seam_Crack_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    mat = bpy.data.materials.new("Mat_Fracture_Crack")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.04, 0.04, 0.04, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.25
    bsdf.inputs["Roughness"].default_value = 0.20
    bsdf.inputs["Emission"].default_value = (0.85, 0.95, 1.0, 1.0)
    bsdf.inputs["Emission Strength"].default_value = 1.8
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mesh.materials.append(mat)

    obj = bpy.data.objects.new("Fracture_Seam_Crack", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def build_fragment(name: str, theta_center: float, z_center: float, w: float, h: float):
    bm = bmesh.new()
    r = 0.0332
    pts = [
        (-0.55 * w, -0.45 * h),
        (0.05 * w, -0.60 * h),
        (0.55 * w, -0.20 * h),
        (0.35 * w, 0.55 * h),
        (-0.35 * w, 0.45 * h),
    ]
    verts = []
    for dx, dz in pts:
        th = theta_center + dx / r
        verts.append(bm.verts.new(Vector((r * math.sin(th), -r * math.cos(th), z_center + dz))))
    bm.faces.new(verts)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)
    strip_textures_keep_slots()

    can_body = bpy.data.objects.get("Can_Body")
    can_rim = bpy.data.objects.get("Can_TopRim")
    if not can_body or not can_rim:
        raise RuntimeError("Can_Body or Can_TopRim not found")

    bpy.context.view_layer.objects.active = can_body
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bpy.context.view_layer.objects.active = can_rim
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

    src_mesh = can_body.data
    mat_slots = list(src_mesh.materials)
    metal_idx = next((i for i, m in enumerate(mat_slots) if m and m.name == "Mat_Can_Metal"), 1)

    root = bpy.data.objects.new("Fracture_Root", None)
    root.empty_display_size = 0.05
    bpy.context.collection.objects.link(root)

    hinge_z = -0.015
    lower = build_shell_piece(src_mesh, "Fracture_Shell_Lower", "lower", hinge_z=0.0)
    upper_l = build_shell_piece(src_mesh, "Fracture_Shell_UpperLeft", "upper_left", hinge_z=hinge_z)
    upper_r = build_shell_piece(src_mesh, "Fracture_Shell_UpperRight", "upper_right", hinge_z=hinge_z)

    for obj in (lower, upper_l, upper_r):
        for m in mat_slots:
            obj.data.materials.append(m)
        add_solidify_thickness(obj, metal_idx)
        obj.parent = root

    # Split TopRim so each half rides attached to its UpperLeft / UpperRight shell
    rim_l = build_split_top_rim(can_rim, "Fracture_TopRim_Left", True, hinge_z)
    rim_r = build_split_top_rim(can_rim, "Fracture_TopRim_Right", False, hinge_z)
    rim_l.parent = upper_l
    rim_r.parent = upper_r

    seam = build_y_crack_seam_mesh()
    seam.parent = root

    metal_mat = bpy.data.materials.get("Mat_Can_Metal")
    frag_specs = [
        ("Fracture_Frag_01", 0.24, 0.008, 0.009, 0.008),
        ("Fracture_Frag_02", -0.26, 0.010, 0.009, 0.008),
        ("Fracture_Frag_03", 0.14, -0.012, 0.008, 0.007),
        ("Fracture_Frag_04", -0.15, 0.028, 0.009, 0.007),
    ]
    frags = []
    for fname, th, zc, w, h in frag_specs:
        fobj = build_fragment(fname, th, zc, w, h)
        if metal_mat:
            fobj.data.materials.append(metal_mat)
        add_solidify_thickness(fobj, 0)
        fobj.parent = root
        frags.append(fobj)

    keep_names = {
        "Fracture_Root",
        "Fracture_Shell_Lower",
        "Fracture_Shell_UpperLeft",
        "Fracture_Shell_UpperRight",
        "Fracture_TopRim_Left",
        "Fracture_TopRim_Right",
        "Fracture_Seam_Crack",
        *[f.name for f in frags],
    }
    for obj in list(bpy.data.objects):
        if obj.name not in keep_names:
            bpy.data.objects.remove(obj, do_unlink=True)

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_materials="EXPORT",
        export_colors=False,
        export_normals=True,
        export_tangents=False,
        export_texcoords=True,
        export_draco_mesh_compression_enable=False,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"EXPORTED {OUT_GLB} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
