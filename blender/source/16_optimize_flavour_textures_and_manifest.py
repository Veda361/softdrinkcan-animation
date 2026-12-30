"""
16_optimize_flavour_textures_and_manifest.py
Phase 2.4 — Optimizes flavour-specific 2048x2048 label textures and 1024x1024
claw/condensation textures to WebP under public/textures/, packs glTF-compliant
metallicRoughness maps (G=roughness, B=metallic), and writes
public/models/export-manifest.json + filesize optimization report.
"""

import json
import os
import numpy as np
from PIL import Image

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
SRC_TEX = os.path.join(PROJECT_ROOT, "blender", "textures")
PUB_TEX = os.path.join(PROJECT_ROOT, "public", "textures")
MANIFEST_PATH = os.path.join(PROJECT_ROOT, "public", "models", "export-manifest.json")
SIZE_REPORT_PATH = os.path.join(SCRIPT_DIR, "glb_filesize_optimization_report.md")

FLAVOURS = [
    "ultra_peachy_keen",
    "ultra_fantasy_ruby_red",
    "original_green",
    "ultra_white",
    "blue_edition",
]


def to_webp(src_path: str, dst_path: str, quality: int = 90):
    img = Image.open(src_path)
    img.save(dst_path, format="WEBP", quality=quality, method=6)
    return os.path.getsize(src_path), os.path.getsize(dst_path), img.size


def pack_metallic_roughness(rgh_path: str, met_path: str, dst_path: str, quality: int = 90):
    """Packs glTF 2.0 metallicRoughnessTexture: R=0, G=Roughness, B=Metallic."""
    rgh = np.array(Image.open(rgh_path).convert("L"), dtype=np.uint8)
    met = np.array(Image.open(met_path).convert("L"), dtype=np.uint8)
    zero = np.zeros_like(rgh)
    packed = np.stack([zero, rgh, met], axis=-1)
    Image.fromarray(packed, mode="RGB").save(dst_path, format="WEBP", quality=quality, method=6)
    return os.path.getsize(rgh_path) + os.path.getsize(met_path), os.path.getsize(dst_path)


def main():
    os.makedirs(PUB_TEX, exist_ok=True)
    shared_dir = os.path.join(PUB_TEX, "shared")
    os.makedirs(shared_dir, exist_ok=True)

    size_rows = []
    manifest = {
        "masterModel": "/models/monster-master-can.glb",
        "masterModelBytes": os.path.getsize(os.path.join(PROJECT_ROOT, "public", "models", "monster-master-can.glb")),
        "nodes": ["Can_Root", "Can_Body", "Can_TopRim", "Can_PullTab", "Can_Condensation", "Can_ClawEmblem"],
        "materials": ["Mat_Can_Label", "Mat_Can_Metal", "Mat_Can_Claw", "Mat_Condensation"],
        "sharedTextures": {},
        "flavours": {},
    }

    for fname in (
        "condensation_albedo_v2.png",
        "condensation_normal_v2.png",
        "condensation_roughness_v2.png",
        "metal_brushed_albedo.png",
        "metal_brushed_normal.png",
        "metal_brushed_roughness.png",
        "claw_normal.png",
        "claw_roughness.png",
    ):
        src = os.path.join(SRC_TEX, fname)
        out_name = fname.replace(".png", ".webp")
        dst = os.path.join(shared_dir, out_name)
        s_b, d_b, dims = to_webp(src, dst, quality=90)
        manifest["sharedTextures"][out_name] = f"/textures/shared/{out_name}"
        size_rows.append((f"shared/{out_name}", f"{dims[0]}x{dims[1]}", s_b, d_b))

    for fid in FLAVOURS:
        f_src = os.path.join(SRC_TEX, "flavours", fid)
        f_dst = os.path.join(PUB_TEX, "flavours", fid)
        os.makedirs(f_dst, exist_ok=True)

        entry = {}
        for map_name in ("label_albedo", "label_normal", "claw_albedo"):
            src = os.path.join(f_src, f"{map_name}.png")
            dst = os.path.join(f_dst, f"{map_name}.webp")
            s_b, d_b, dims = to_webp(src, dst, quality=90)
            entry[map_name] = f"/textures/flavours/{fid}/{map_name}.webp"
            size_rows.append((f"{fid}/{map_name}.webp", f"{dims[0]}x{dims[1]}", s_b, d_b))

        mr_dst = os.path.join(f_dst, "label_metallic_roughness.webp")
        s_b, d_b = pack_metallic_roughness(
            os.path.join(f_src, "label_roughness.png"),
            os.path.join(f_src, "label_metallic.png"),
            mr_dst,
            quality=90,
        )
        entry["label_metallic_roughness"] = f"/textures/flavours/{fid}/label_metallic_roughness.webp"
        size_rows.append((f"{fid}/label_metallic_roughness.webp", "2048x2048", s_b, d_b))
        manifest["flavours"][fid] = entry

    with open(MANIFEST_PATH, "w", encoding="utf-8") as fp:
        json.dump(manifest, fp, indent=2)

    total_src = sum(r[2] for r in size_rows)
    total_dst = sum(r[3] for r in size_rows)
    glb_kb = manifest["masterModelBytes"] / 1024.0

    lines = [
        "# Phase 2.4 File-Size Optimization Report",
        "",
        f"- **Shared Master GLB**: `/models/monster-master-can.glb` — **{glb_kb:.1f} KB** (no Draco required; native `GLTFLoader`)",
        f"- **Source PNG Texture Total**: `{total_src / (1024 * 1024):.2f} MB`",
        f"- **Optimized WebP Texture Total**: `{total_dst / (1024 * 1024):.2f} MB` (**{(1.0 - total_dst / max(total_src, 1)) * 100.0:.1f}% reduction**)",
        "",
        "| Asset | Resolution | Source PNG (KB) | Optimized WebP (KB) |",
        "| :--- | :---: | ---: | ---: |",
    ]
    for name, res, sb, db in size_rows:
        lines.append(f"| `{name}` | {res} | {sb / 1024.0:.1f} | {db / 1024.0:.1f} |")

    with open(SIZE_REPORT_PATH, "w", encoding="utf-8") as fp:
        fp.write("\n".join(lines) + "\n")

    print(f"[16_optimize_flavour_textures_and_manifest] Wrote manifest and {len(size_rows)} WebP textures.")


if __name__ == "__main__":
    main()

