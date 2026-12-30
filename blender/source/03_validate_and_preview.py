"""
03_validate_and_preview.py
Validates hierarchy, dimensions, and mesh topology of monster_master_can.blend,
writes blender/source/validation_report.md, and renders 4 inspection previews
without saving temporary lights/cameras into the .blend file.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLEND_PATH = os.path.join(SCRIPT_DIR, "monster_master_can.blend")
PREVIEW_DIR = os.path.join(SCRIPT_DIR, "previews")
REPORT_PATH = os.path.join(SCRIPT_DIR, "validation_report.md")


def validate_mesh(obj):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.ensure_lookup_table()
    bm.edges.ensure_lookup_table()
    bm.faces.ensure_lookup_table()

    non_manifold = sum(1 for e in bm.edges if not e.is_manifold)
    loose_verts = sum(1 for v in bm.verts if len(v.link_edges) == 0)
    zero_area = sum(1 for f in bm.faces if f.calc_area() < 1e-10)
    tris = sum(len(f.verts) - 2 for f in bm.faces)
    has_uvs = len(obj.data.uv_layers) > 0

    result = {
        "name": obj.name,
        "verts": len(bm.verts),
        "faces": len(bm.faces),
        "tris": tris,
        "non_manifold_edges": non_manifold,
        "loose_verts": loose_verts,
        "zero_area_faces": zero_area,
        "has_uvs": has_uvs,
        "materials": [m.name for m in obj.data.materials if m],
        "scale": tuple(round(v, 4) for v in obj.scale),
        "rotation": tuple(round(v, 4) for v in obj.rotation_euler),
    }
    bm.free()
    return result


def compute_assembly_bounds(objects):
    min_co = Vector((float("inf"), float("inf"), float("inf")))
    max_co = Vector((float("-inf"), float("-inf"), float("-inf")))

    for obj in objects:
        if obj.type != "MESH":
            continue
        for corner in obj.bound_box:
            world_pt = obj.matrix_world @ Vector(corner)
            min_co.x = min(min_co.x, world_pt.x)
            min_co.y = min(min_co.y, world_pt.y)
            min_co.z = min(min_co.z, world_pt.z)
            max_co.x = max(max_co.x, world_pt.x)
            max_co.y = max(max_co.y, world_pt.y)
            max_co.z = max(max_co.z, world_pt.z)

    return min_co, max_co


def setup_inspection_rig():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 900
    scene.render.resolution_y = 900
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("InspectionWorld")
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.04, 0.045, 0.055, 1.0)
    bg.inputs["Strength"].default_value = 1.0
    scene.world = world

    def add_light(name, ltype, loc, rot_deg, energy, size=0.5):
        ldata = bpy.data.lights.new(name=name, type=ltype)
        ldata.energy = energy
        if ltype == "AREA":
            ldata.size = size
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = loc
        lobj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        bpy.context.collection.objects.link(lobj)

    add_light("Key", "AREA", (0.25, -0.30, 0.22), (62, 0, 38), 18.0, 0.35)
    add_light("RimL", "AREA", (-0.28, 0.22, 0.14), (72, 0, -140), 22.0, 0.30)
    add_light("RimR", "AREA", (0.28, 0.22, 0.05), (80, 0, 140), 16.0, 0.30)
    add_light("Top", "AREA", (0.0, 0.0, 0.35), (0, 0, 0), 10.0, 0.40)

    cam_data = bpy.data.cameras.new("InspectCam")
    cam_obj = bpy.data.objects.new("InspectCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    return scene, cam_obj


def aim_camera(cam_obj, location, target=(0.0, 0.0, 0.0), ortho=False, ortho_scale=0.21, lens=65.0):
    cam_obj.location = Vector(location)
    direction = Vector(target) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam_obj.data.ortho_scale = ortho_scale
    else:
        cam_obj.data.lens = lens


def main():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=BLEND_PATH)
    bpy.context.view_layer.update()

    root = bpy.data.objects.get("Can_Root")
    expected_children = [
        "Can_Body",
        "Can_TopRim",
        "Can_PullTab",
        "Can_Condensation",
        "Can_ClawEmblem",
    ]

    mesh_objs = [bpy.data.objects[n] for n in expected_children if n in bpy.data.objects]
    min_co, max_co = compute_assembly_bounds(mesh_objs)
    size = max_co - min_co
    center = (min_co + max_co) * 0.5

    reports = [validate_mesh(o) for o in mesh_objs]

    # Write validation report
    lines = [
        "# Master Can Geometry Validation Report",
        "",
        f"- **Blender Version**: {bpy.app.version_string}",
        f"- **Root Object**: `Can_Root` at `{tuple(round(v, 4) for v in root.location)}`",
        f"- **Children Found**: {', '.join(o.name for o in mesh_objs)}",
        f"- **Assembly Width (X)**: `{size.x:.4f} m` (target `0.0660 m`)",
        f"- **Assembly Depth (Y)**: `{size.y:.4f} m` (target `0.0660 m`)",
        f"- **Assembly Height (Z)**: `{size.z:.4f} m` (target `0.1680 m`)",
        f"- **Z Range**: `[{min_co.z:.4f}, {max_co.z:.4f}] m` (target `[-0.0840, +0.0840] m`)",
        f"- **Geometric Center**: `({center.x:.4f}, {center.y:.4f}, {center.z:.4f}) m`",
        "",
        "## Mesh Topology & Material Slots",
        "",
        "| Object | Verts | Faces | Tris | Non-Manifold | Loose Verts | Zero-Area | UVs | Materials |",
        "| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :---: | :--- |",
    ]
    for r in reports:
        lines.append(
            f"| `{r['name']}` | {r['verts']} | {r['faces']} | {r['tris']} | "
            f"{r['non_manifold_edges']} | {r['loose_verts']} | {r['zero_area_faces']} | "
            f"{'Yes' if r['has_uvs'] else 'No'} | {', '.join(r['materials'])} |"
        )

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    # Render 4 inspection views
    scene, cam = setup_inspection_rig()

    views = [
        ("preview_front_ortho.png", (0.0, -0.35, 0.0), (0.0, 0.0, 0.0), True, 0.21, 65.0),
        ("preview_three_quarter.png", (0.20, -0.24, 0.09), (0.0, 0.0, 0.0), False, 0.21, 60.0),
        ("preview_top_detail.png", (0.06, -0.09, 0.145), (0.0, 0.0, 0.078), False, 0.21, 75.0),
        ("preview_bottom_detail.png", (0.06, -0.09, -0.145), (0.0, 0.0, -0.078), False, 0.21, 75.0),
    ]

    for fname, loc, tgt, ortho, oscale, lens in views:
        aim_camera(cam, loc, tgt, ortho=ortho, ortho_scale=oscale, lens=lens)
        scene.render.filepath = os.path.join(PREVIEW_DIR, fname)
        bpy.ops.render.render(write_still=True)

    print(f"[03_validate_and_preview] Validation report and 4 previews written.")


if __name__ == "__main__":
    main()

