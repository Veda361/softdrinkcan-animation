"""
09_final_claw_refinement.py
Phase 2.2.2 — Final Claw Emblem Visual Refinement.
Loads monster_master_can_pbr_v2.blend, builds an aggressive, organically irregular
three-claw-inspired beveled mesh, generates SDF-based edge-defined PBR textures
(claw_albedo.png, claw_roughness.png, claw_normal.png) in blender/textures/,
updates Mat_Can_Claw with zero-emission rich metallic PBR, and saves
blender/source/monster_master_can_pbr_v3.blend.
"""

import math
import os
import numpy as np
import bpy
import bmesh

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v2.blend")
OUT_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_pbr_v3.blend")
TEX_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "textures"))

UV_X_MIN, UV_X_MAX = -0.020, 0.020
UV_Z_MIN, UV_Z_MAX = -0.036, 0.048


def get_refined_claw_contours():
    """
    3 original, aggressively contoured claw-slash silhouettes in (x_arc_m, z_m).
    Features hooked/torn upper crowns, deep asymmetric notches, organic S-curve flow,
    and razor-sharp tapered lower fangs.
    """
    left_claw = [
        (-0.0082, -0.0275),  # sharp curved lower tip
        (-0.0072, -0.0200),
        (-0.0066, -0.0120),
        (-0.0076, -0.0055),  # inward bite
        (-0.0062,  0.0015),
        (-0.0068,  0.0085),
        (-0.0058,  0.0160),  # mid swell
        (-0.0070,  0.0225),  # upper-mid notch
        (-0.0059,  0.0295),
        (-0.0068,  0.0355),
        (-0.0054,  0.0402),  # inner crown corner
        (-0.0088,  0.0428),  # crown ridge
        (-0.0118,  0.0412),  # crown dip
        (-0.0172,  0.0452),  # aggressive upper-left hook tip
        (-0.0156,  0.0398),  # hook barb
        (-0.0124,  0.0368),  # deep throat under hook
        (-0.0114,  0.0315),
        (-0.0128,  0.0255),  # outer jagged tear
        (-0.0112,  0.0190),
        (-0.0122,  0.0115),
        (-0.0108,  0.0045),
        (-0.0119, -0.0030),  # lower-mid tear
        (-0.0104, -0.0105),
        (-0.0108, -0.0175),
        (-0.0094, -0.0230),
    ]

    center_claw = [
        (-0.0005, -0.0340),  # commanding lowest fang tip
        ( 0.0012, -0.0255),
        ( 0.0022, -0.0165),
        ( 0.0014, -0.0090),  # lower serration
        ( 0.0028, -0.0010),
        ( 0.0022,  0.0070),
        ( 0.0036,  0.0155),  # mid-right swell
        ( 0.0024,  0.0230),  # notch
        ( 0.0035,  0.0310),
        ( 0.0028,  0.0375),
        ( 0.0056,  0.0436),  # upper-right crown barb
        ( 0.0020,  0.0432),
        (-0.0008,  0.0462),  # jagged central apex
        (-0.0042,  0.0422),
        (-0.0064,  0.0435),  # upper-left split horn
        (-0.0040,  0.0365),
        (-0.0028,  0.0295),
        (-0.0040,  0.0215),  # left jagged tear
        (-0.0025,  0.0135),
        (-0.0036,  0.0055),
        (-0.0024, -0.0025),
        (-0.0032, -0.0110),
        (-0.0020, -0.0195),
        (-0.0016, -0.0270),
    ]

    right_claw = [
        ( 0.0086, -0.0255),  # sharp lower tip
        ( 0.0104, -0.0180),
        ( 0.0114, -0.0100),
        ( 0.0106, -0.0025),  # outer notch
        ( 0.0120,  0.0055),
        ( 0.0112,  0.0135),
        ( 0.0126,  0.0215),
        ( 0.0116,  0.0290),
        ( 0.0128,  0.0355),
        ( 0.0174,  0.0438),  # sweeping upper-right hook tip
        ( 0.0132,  0.0425),
        ( 0.0102,  0.0440),  # crown peak
        ( 0.0070,  0.0395),
        ( 0.0062,  0.0335),
        ( 0.0076,  0.0265),  # inner jagged bite
        ( 0.0064,  0.0185),
        ( 0.0078,  0.0105),
        ( 0.0066,  0.0020),
        ( 0.0080, -0.0065),
        ( 0.0072, -0.0145),
        ( 0.0080, -0.0205),
    ]

    return [left_claw, center_claw, right_claw]


def point_to_segments_dist_sq(px, py, contours):
    """Computes minimum squared distance from grid (px, py) to all contour edges."""
    min_d2 = np.full_like(px, 1e9, dtype=np.float32)
    for poly in contours:
        n = len(poly)
        for i in range(n):
            ax, ay = poly[i]
            bx, by = poly[(i + 1) % n]
            abx, aby = bx - ax, by - ay
            ab2 = abx * abx + aby * aby + 1e-12
            t = np.clip(((px - ax) * abx + (py - ay) * aby) / ab2, 0.0, 1.0)
            cx = ax + t * abx
            cy = ay + t * aby
            d2 = (px - cx) ** 2 + (py - cy) ** 2
            min_d2 = np.minimum(min_d2, d2)
    return min_d2


def save_rgba(name: str, filepath: str, rgba: np.ndarray, colorspace: str):
    h, w, _ = rgba.shape
    img = bpy.data.images.new(name=name, width=w, height=h, alpha=True)
    img.colorspace_settings.name = colorspace
    img.pixels.foreach_set(np.clip(rgba, 0.0, 1.0).astype(np.float32).ravel())
    img.filepath_raw = filepath
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def generate_claw_textures(contours):
    """
    Generates 1024x1024 power-of-two textures for Mat_Can_Claw with crisp darker edge
    definition around the bevel/silhouette and rich metallic emerald-acid green fill.
    """
    os.makedirs(TEX_DIR, exist_ok=True)
    size = 1024
    rng = np.random.default_rng(303)

    u = np.linspace(0.0, 1.0, size, dtype=np.float32)
    v = np.linspace(0.0, 1.0, size, dtype=np.float32)
    uu, vv = np.meshgrid(u, v)
    px = UV_X_MIN + uu * (UV_X_MAX - UV_X_MIN)
    pz = UV_Z_MIN + vv * (UV_Z_MAX - UV_Z_MIN)

    dist = np.sqrt(point_to_segments_dist_sq(px, pz, contours))
    # Edge zone: 0.0 m -> 0.00045 m (bevel + dark anodized border)
    edge_blend = np.clip((dist - 0.00018) / 0.00032, 0.0, 1.0)

    # Subtle vertical metallic grain
    col_grain = rng.normal(0.0, 0.03, (1, size)).astype(np.float32)
    fine = rng.normal(0.0, 0.015, (size, size)).astype(np.float32)
    grain = col_grain + fine

    # Deep dark-emerald edge vs rich saturated green center (sRGB values)
    r = (1.0 - edge_blend) * 0.015 + edge_blend * np.clip(0.055 + grain * 0.2, 0.0, 1.0)
    g = (1.0 - edge_blend) * 0.140 + edge_blend * np.clip(0.720 + grain * 0.5, 0.0, 1.0)
    b = (1.0 - edge_blend) * 0.020 + edge_blend * np.clip(0.075 + grain * 0.2, 0.0, 1.0)
    albedo = np.stack([r, g, b, np.ones_like(r)], axis=-1)
    save_rgba("claw_albedo", os.path.join(TEX_DIR, "claw_albedo.png"), albedo, "sRGB")

    # Roughness: darker edge slightly rougher (0.34), raised face crisp metallic (0.17)
    rgh_val = (1.0 - edge_blend) * 0.34 + edge_blend * np.clip(0.17 + grain * 0.35, 0.10, 0.30)
    rough = np.stack([rgh_val, rgh_val, rgh_val, np.ones_like(rgh_val)], axis=-1)
    save_rgba("claw_roughness", os.path.join(TEX_DIR, "claw_roughness.png"), rough, "Non-Color")

    # Normal: subtle anisotropic micro-grain
    dy, dx = np.gradient(grain)
    nx = -dx * 0.8
    ny = -dy * 0.4
    nz = np.ones_like(grain)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    normal_rgb = np.stack([0.5 + 0.5 * (nx / norm), 0.5 + 0.5 * (ny / norm), 0.5 + 0.5 * (nz / norm), np.ones_like(grain)], axis=-1)
    save_rgba("claw_normal", os.path.join(TEX_DIR, "claw_normal.png"), normal_rgb, "Non-Color")


def build_claw_piece(contour, relief: float = 0.00062, bevel_offset: float = 0.00011):
    bm = bmesh.new()
    verts = [bm.verts.new((x, 0.0, z)) for x, z in contour]
    edges = [bm.edges.new((verts[i], verts[(i + 1) % len(verts)])) for i in range(len(verts))]

    bmesh.ops.triangle_fill(bm, edges=edges, use_beauty=True)

    geom = list(bm.faces) + list(bm.edges) + list(bm.verts)
    ret = bmesh.ops.extrude_face_region(bm, geom=geom)
    extruded_verts = [g for g in ret["geom"] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=extruded_verts, vec=(0.0, relief, 0.0))

    front_edges = [
        e for e in bm.edges
        if all(abs(v.co.y - relief) < 1e-6 for v in e.verts)
        and sum(1 for f in e.link_faces if f.normal.y > 0.5) == 1
        and sum(1 for f in e.link_faces if abs(f.normal.y) < 0.5) == 1
    ]
    if front_edges:
        # 1-segment sharp chamfer so silhouette stays razor-sharp while catching edge highlights
        bmesh.ops.bevel(
            bm,
            geom=front_edges,
            offset=bevel_offset,
            segments=1,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def wrap_and_uv(bm, r_base: float = 0.03338):
    uv_layer = bm.loops.layers.uv.get("UVMap") or bm.loops.layers.uv.new("UVMap")
    for face in bm.faces:
        for loop in face.loops:
            x_arc, y_relief, z = loop.vert.co.x, loop.vert.co.y, loop.vert.co.z
            u = (x_arc - UV_X_MIN) / (UV_X_MAX - UV_X_MIN)
            v = (z - UV_Z_MIN) / (UV_Z_MAX - UV_Z_MIN)
            loop[uv_layer].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))

    for v in bm.verts:
        x_arc, y_relief, z = v.co.x, v.co.y, v.co.z
        r = r_base + y_relief
        theta = x_arc / r_base
        v.co.x = r * math.sin(theta)
        v.co.y = -r * math.cos(theta)
        v.co.z = z

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)


def rebuild_claw_mesh(root, mat_claw, contours):
    existing = bpy.data.objects.get("Can_ClawEmblem")
    if existing:
        bpy.data.objects.remove(existing, do_unlink=True)

    combined = bmesh.new()
    for contour in contours:
        piece = build_claw_piece(contour)
        wrap_and_uv(piece, r_base=0.03338)
        tmp = bpy.data.meshes.new("_tmp_claw_v3")
        piece.to_mesh(tmp)
        piece.free()
        combined.from_mesh(tmp)
        bpy.data.meshes.remove(tmp)

    bmesh.ops.recalc_face_normals(combined, faces=combined.faces)
    mesh = bpy.data.meshes.new("Can_ClawEmblem_Mesh")
    combined.to_mesh(mesh)
    combined.free()

    mesh.materials.append(mat_claw)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.use_auto_smooth = True
    mesh.auto_smooth_angle = math.radians(32.0)

    obj = bpy.data.objects.new("Can_ClawEmblem", mesh)
    obj.parent = root
    bpy.context.collection.objects.link(obj)
    return obj


def update_claw_material(mat_claw):
    mat_claw.use_nodes = True
    nt = mat_claw.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (450, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (120, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    uv = nt.nodes.new("ShaderNodeTexCoord")
    uv.location = (-600, 0)

    def load_tex(fname, cs, loc):
        img = bpy.data.images.load(os.path.join(TEX_DIR, fname), check_existing=True)
        img.colorspace_settings.name = cs
        node = nt.nodes.new("ShaderNodeTexImage")
        node.image = img
        node.location = loc
        nt.links.new(uv.outputs["UV"], node.inputs["Vector"])
        return node

    t_alb = load_tex("claw_albedo.png", "sRGB", (-260, 260))
    t_rgh = load_tex("claw_roughness.png", "Non-Color", (-260, 0))
    t_nrm = load_tex("claw_normal.png", "Non-Color", (-260, -260))

    nrm_map = nt.nodes.new("ShaderNodeNormalMap")
    nrm_map.location = (-20, -260)
    nrm_map.inputs["Strength"].default_value = 0.25
    nt.links.new(t_nrm.outputs["Color"], nrm_map.inputs["Color"])

    bsdf.inputs["Metallic"].default_value = 0.68
    if "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Strength"].default_value = 0.0

    nt.links.new(t_alb.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(t_rgh.outputs["Color"], bsdf.inputs["Roughness"])
    nt.links.new(nrm_map.outputs["Normal"], bsdf.inputs["Normal"])


def main():
    contours = get_refined_claw_contours()
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)
    generate_claw_textures(contours)

    root = bpy.data.objects["Can_Root"]
    mat_claw = bpy.data.materials["Mat_Can_Claw"]

    update_claw_material(mat_claw)
    rebuild_claw_mesh(root, mat_claw, contours)

    bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
    print(f"[09_final_claw_refinement] Saved {OUT_BLEND}")


if __name__ == "__main__":
    main()

