"""
19_clean_flavour_textures.py
Phase 3.4B — Regenerates clean, consistent 2048x2048 label PBR textures
for all five editions under blender/textures/flavours/<id>/, removing all
artificial 'CONCEPT EDITION', 'CLASSIC CONCEPT', '500 ml e', and arbitrary
geometric clutter while preserving exact Can_Body UV alignment.
"""

import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
TEX_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "textures"))
FLAVOUR_TEX_DIR = os.path.join(TEX_ROOT, "flavours")

SIZE = 2048
U_MIN, U_MAX = 0.02, 0.98
V_MIN, V_MAX = 0.24, 0.98
X0 = int(U_MIN * SIZE)
X1 = int(U_MAX * SIZE)
W_LABEL = X1 - X0
Y_TOP = int((1.0 - V_MAX) * SIZE)
Y_BOT = int((1.0 - V_MIN) * SIZE)
H_LABEL = Y_BOT - Y_TOP
X_CENTER = (X0 + X1) // 2

FONT_BOLD = "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf"
FONT_COND = "/usr/share/fonts/truetype/ubuntu/Ubuntu-C.ttf"

FLAVOUR_SPECS = [
    {
        "id": "ultra_peachy_keen",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA PEACHY KEEN",
        "tagline": "PEACH",
        "bg_top": (242, 162, 112),
        "bg_mid": (228, 126, 76),
        "bg_bot": (176, 78, 42),
        "accent": (124, 40, 14),
        "accent_light": (255, 232, 212),
        "text_main": (255, 250, 245),
        "text_shadow": (96, 32, 12),
        "base_roughness": 116,
        "base_metallic": 95,
    },
    {
        "id": "ultra_fantasy_ruby_red",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA FANTASY RUBY RED",
        "tagline": "RUBY GRAPEFRUIT",
        "bg_top": (236, 78, 144),
        "bg_mid": (206, 34, 102),
        "bg_bot": (132, 14, 58),
        "accent": (255, 218, 236),
        "accent_light": (255, 236, 246),
        "text_main": (255, 248, 252),
        "text_shadow": (74, 8, 36),
        "base_roughness": 88,
        "base_metallic": 115,
    },
    {
        "id": "original_green",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ORIGINAL",
        "tagline": "CITRUS",
        "bg_top": (16, 20, 18),
        "bg_mid": (9, 12, 10),
        "bg_bot": (5, 7, 6),
        "accent": (46, 224, 64),
        "accent_light": (160, 250, 170),
        "text_main": (244, 252, 246),
        "text_shadow": (4, 10, 6),
        "base_roughness": 78,
        "base_metallic": 65,
    },
    {
        "id": "ultra_white",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ZERO ULTRA",
        "tagline": "CITRUS",
        "bg_top": (228, 234, 242),
        "bg_mid": (206, 214, 224),
        "bg_bot": (172, 182, 196),
        "accent": (58, 70, 86),
        "accent_light": (110, 124, 142),
        "text_main": (22, 28, 36),
        "text_shadow": (245, 248, 252),
        "base_roughness": 102,
        "base_metallic": 130,
    },
    {
        "id": "blue_edition",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "BLUE EDITION",
        "tagline": "BLUE RASPBERRY",
        "bg_top": (12, 42, 80),
        "bg_mid": (7, 24, 52),
        "bg_bot": (4, 12, 30),
        "accent": (36, 216, 244),
        "accent_light": (168, 244, 255),
        "text_main": (236, 252, 255),
        "text_shadow": (3, 10, 24),
        "base_roughness": 82,
        "base_metallic": 155,
    },
]


def load_font(path: str, size: int):
    return ImageFont.truetype(path, size)


def draw_centered_text(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, font, fill, shadow_fill=None):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx, ty = x - tw // 2, y - th // 2
    if shadow_fill is not None:
        draw.text((tx + 2, ty + 3), text, font=font, fill=shadow_fill)
    draw.text((tx, ty), text, font=font, fill=fill)


def generate_clean_label(spec):
    out_dir = os.path.join(FLAVOUR_TEX_DIR, spec["id"])
    os.makedirs(out_dir, exist_ok=True)

    arr = np.zeros((SIZE, SIZE, 3), dtype=np.uint8)
    arr[:, :] = spec["bg_mid"]
    t_vals = np.linspace(0.0, 1.0, H_LABEL, dtype=np.float32)[:, None, None]
    top_c = np.array(spec["bg_top"], dtype=np.float32)
    mid_c = np.array(spec["bg_mid"], dtype=np.float32)
    bot_c = np.array(spec["bg_bot"], dtype=np.float32)
    grad = np.where(
        t_vals < 0.5,
        top_c * (1.0 - t_vals * 2.0) + mid_c * (t_vals * 2.0),
        mid_c * (1.0 - (t_vals - 0.5) * 2.0) + bot_c * ((t_vals - 0.5) * 2.0),
    )
    arr[Y_TOP:Y_BOT, X0:X1] = np.clip(grad, 0, 255).astype(np.uint8)

    alb_img = Image.fromarray(arr, mode="RGB")
    spot_mask = Image.new("L", (SIZE, SIZE), 0)
    draw_alb = ImageDraw.Draw(alb_img)
    draw_spot = ImageDraw.Draw(spot_mask)

    # Clean top & bottom metallic trim bands only (no arbitrary side shapes)
    for band_y in (Y_TOP + 24, Y_BOT - 32):
        draw_alb.rectangle((X0, band_y, X1, band_y + 10), fill=spec["accent"])
        draw_spot.rectangle((X0, band_y, X1, band_y + 10), fill=255)

    # Clean, consistent front label hierarchy below Can_ClawEmblem
    f_brand = load_font(FONT_COND, 112)
    f_sub = load_font(FONT_BOLD, 42)
    f_flav = load_font(FONT_BOLD, 56)
    f_tag = load_font(FONT_REG, 30)

    draw_centered_text(draw_alb, X_CENTER, 1170, spec["brand"], f_brand, spec["text_main"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1170, spec["brand"], f_brand, 255)

    draw_centered_text(draw_alb, X_CENTER, 1250, spec["sub"], f_sub, spec["accent"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1250, spec["sub"], f_sub, 255)

    draw_centered_text(draw_alb, X_CENTER, 1340, spec["flavour"], f_flav, spec["text_main"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1340, spec["flavour"], f_flav, 255)

    draw_centered_text(draw_alb, X_CENTER, 1412, spec["tagline"], f_tag, spec["accent_light"], spec["text_shadow"])

    alb_img.save(os.path.join(out_dir, "label_albedo.png"))

    spot_np = np.array(spot_mask, dtype=np.float32) / 255.0
    rng = np.random.default_rng(700 + len(spec["id"]))
    grain = rng.normal(0.0, 3.5, (SIZE, SIZE)).astype(np.float32)

    rgh_np = np.clip(spec["base_roughness"] * (1.0 - spot_np) + 46.0 * spot_np + grain, 24, 235).astype(np.uint8)
    Image.fromarray(rgh_np, mode="L").save(os.path.join(out_dir, "label_roughness.png"))

    met_np = np.clip(spec["base_metallic"] * (1.0 - spot_np) + 195.0 * spot_np, 0, 255).astype(np.uint8)
    Image.fromarray(met_np, mode="L").save(os.path.join(out_dir, "label_metallic.png"))

    height = spot_np * 1.0 + (grain / 255.0) * 0.25
    dy, dx = np.gradient(height)
    nx, ny, nz = -dx * 2.0, -dy * 2.0, np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    nrm_rgb = np.stack([(0.5 + 0.5 * nx / norm) * 255.0, (0.5 + 0.5 * ny / norm) * 255.0, (0.5 + 0.5 * nz / norm) * 255.0], axis=-1).clip(0, 255).astype(np.uint8)
    Image.fromarray(nrm_rgb, mode="RGB").save(os.path.join(out_dir, "label_normal.png"))


def main():
    for spec in FLAVOUR_SPECS:
        generate_clean_label(spec)
        print(f"[19_clean_flavour_textures] Cleaned 2048x2048 label set for {spec['id']}")


if __name__ == "__main__":
    main()

