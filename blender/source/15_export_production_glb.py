"""
15_export_production_glb.py
Phase 2.4 — Exports the shared master 500ml Monster can from
blender/source/monster_master_can_flavours_v2.blend to
public/models/monster-master-can.glb without Draco (100% native GLTFLoader).
"""

import os
import bpy

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_flavours_v2.blend")
OUT_DIR = os.path.join(PROJECT_ROOT, "public", "models")
OUT_GLB = os.path.join(OUT_DIR, "monster-master-can.glb")


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)

    # Ensure only the Can_Root hierarchy is present and visible
    expected = {"Can_Root", "Can_Body", "Can_TopRim", "Can_PullTab", "Can_Condensation", "Can_ClawEmblem"}
    for obj in list(bpy.data.objects):
        if obj.name not in expected:
            bpy.data.objects.remove(obj, do_unlink=True)
        else:
            obj.hide_viewport = False
            obj.hide_render = False

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        export_yup=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_tangents=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_draco_mesh_compression_enable=False,
        export_cameras=False,
        export_lights=False,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"[15_export_production_glb] Exported {OUT_GLB} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()

