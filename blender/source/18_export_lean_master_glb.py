"""
18_export_lean_master_glb.py
Phase 2.4.1 — Exports a lean, geometry-only shared master GLB
(public/models/monster-master-can.glb) from monster_master_can_flavours_v2.blend.
Preserves Can_Root, all 5 meshes, UVs, tangents, normals, pivots, and all 4
material slots (Mat_Can_Label, Mat_Can_Metal, Mat_Can_Claw, Mat_Condensation)
without embedding 7 MB of duplicate PNG textures.
"""

import os
import bpy

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
SRC_BLEND = os.path.join(SCRIPT_DIR, "monster_master_can_flavours_v2.blend")
OUT_GLB = os.path.join(PROJECT_ROOT, "public", "models", "monster-master-can.glb")


def strip_embedded_textures_for_external_loading(mat_name: str, base_color, metallic: float, roughness: float, alpha: float = 1.0):
    mat = bpy.data.materials[mat_name]
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Alpha" in bsdf.inputs:
        bsdf.inputs["Alpha"].default_value = alpha
    if alpha < 1.0:
        mat.blend_method = "BLEND"
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])


def main():
    bpy.ops.wm.open_mainfile(filepath=SRC_BLEND)

    expected = {"Can_Root", "Can_Body", "Can_TopRim", "Can_PullTab", "Can_Condensation", "Can_ClawEmblem"}
    for obj in list(bpy.data.objects):
        if obj.name not in expected:
            bpy.data.objects.remove(obj, do_unlink=True)
        else:
            obj.hide_viewport = False
            obj.hide_render = False

    # Preserve all 4 material slots with clean PBR defaults (external WebP maps assigned at runtime)
    strip_embedded_textures_for_external_loading("Mat_Can_Label", (0.85, 0.85, 0.85, 1.0), 0.5, 0.35)
    strip_embedded_textures_for_external_loading("Mat_Can_Metal", (0.84, 0.85, 0.87, 1.0), 0.94, 0.22)
    strip_embedded_textures_for_external_loading("Mat_Can_Claw", (0.05, 0.70, 0.08, 1.0), 0.48, 0.20)
    strip_embedded_textures_for_external_loading("Mat_Condensation", (0.78, 0.84, 0.90, 1.0), 0.0, 0.06, alpha=0.22)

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
    print(f"[18_export_lean_master_glb] Exported lean master GLB: {OUT_GLB} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()

