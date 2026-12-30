"""
11_generate_flavour_textures.py
Generates 2048x2048 power-of-two flavour label PBR textures (albedo, roughness,
metallic, normal) aligned to Can_Body's UVMap (u in [0.02, 0.98], v in [0.24, 0.98]),
plus tuned subtle condensation albedo maps under blender/textures/.
"""

import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
TEX_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "textures"))
FLAVOUR_TEX_DIR = os.path.join(TEX_ROOT, "flavours")

SIZE = 2048
# UV bounds of Mat_Can_Label on Can_Body: u in [0.02, 0.98], v in [0.24, 0.98]
U_MIN, U_MAX = 0.02, 0.98
V_MIN, V_MAX = 0.24, 0.98
X0 = int(U_MIN * SIZE)  # 41
X1 = int(U_MAX * SIZE)  # 2007
W_LABEL = X1 - X0       # 1966
# PIL y=0 is UV v=1.0
Y_TOP = int((1.0 - V_MAX) * SIZE)  # 41
Y_BOT = int((1.0 - V_MIN) * SIZE)  # 1556
H_LABEL = Y_BOT - Y_TOP            # 1515
X_CENTER = (X0 + X1) // 2          # 1024

FONT_BOLD = "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf"
FONT_COND = "/usr/share/fonts/truetype/ubuntu/Ubuntu-C.ttf"
FONT_MONO = "/usr/share/fonts/truetype/ubuntu/UbuntuMono-B.ttf"

FLAVOUR_SPECS = [
    {
        "id": "ultra_peachy_keen",
        "series": "ZERO SUGAR  •  CONCEPT EDITION",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA PEACHY KEEN",
        "tagline": "SUN-RIPENED PEACH  •  CRISP & REFRESHING",
        "bg_top": (244, 178, 134),
        "bg_mid": (236, 146, 98),
        "bg_bot": (205, 108, 68),
        "accent": (255, 240, 224),
        "accent_dark": (132, 54, 24),
        "text_main": (255, 248, 242),
        "motif": "peachy_swirls",
        "base_roughness": 110,  # ~0.43 matte-textured
        "base_metallic": 120,   # ~0.47
    },
    {
        "id": "ultra_fantasy_ruby_red",
        "series": "ZERO SUGAR  •  CONCEPT EDITION",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA FANTASY RUBY RED",
        "tagline": "RUBY GRAPEFRUIT  •  ELECTRIC CITRUS",
        "bg_top": (244, 92, 158),
        "bg_mid": (222, 46, 118),
        "bg_bot": (162, 20, 74),
        "accent": (255, 228, 242),
        "accent_dark": (92, 12, 48),
        "text_main": (255, 245, 250),
        "motif": "ruby_facets",
        "base_roughness": 82,   # ~0.32 satin-gloss
        "base_metallic": 135,   # ~0.53
    },
    {
        "id": "original_green",
        "series": "ORIGINAL FORMULA  •  CONCEPT",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ORIGINAL GREEN",
        "tagline": "HIGH-VOLTAGE CITRUS  •  500 ML",
        "bg_top": (18, 22, 20),
        "bg_mid": (10, 13, 11),
        "bg_bot": (6, 8, 7),
        "accent": (46, 224, 64),
        "accent_dark": (16, 88, 24),
        "text_main": (242, 250, 244),
        "motif": "electric_slashes",
        "base_roughness": 74,   # ~0.29 satin-black
        "base_metallic": 70,    # ~0.27
    },
    {
        "id": "ultra_white",
        "series": "ZERO SUGAR  •  CONCEPT EDITION",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ZERO ULTRA",
        "tagline": "CRISP CITRUS  •  ULTRA CLEAN FINISH",
        "bg_top": (238, 242, 248),
        "bg_mid": (224, 230, 238),
        "bg_bot": (198, 206, 218),
        "accent": (118, 134, 154),
        "accent_dark": (56, 68, 84),
        "text_main": (28, 34, 42),
        "motif": "silver_filigree",
        "base_roughness": 98,   # ~0.38 textured white
        "base_metallic": 145,   # ~0.57
    },
    {
        "id": "blue_edition",
        "series": "LIMITED CONCEPT  •  BLUE EDITION",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "BLUE RASPBERRY & MANDARIN",
        "tagline": "BIOLUMINESCENT CITRUS FUSION",
        "bg_top": (14, 46, 86),
        "bg_mid": (8, 26, 56),
        "bg_bot": (4, 12, 32),
        "accent": (36, 216, 244),
        "accent_dark": (14, 96, 138),
        "text_main": (232, 250, 255),
        "motif": "pandora_arcs",
        "base_roughness": 78,   # ~0.31 brushed-metallic
        "base_metallic": 175,   # ~0.69
    },
]


def load_font(path: str, size: int):
    return ImageFont.truetype(path, size)


def draw_centered_text(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((x - tw // 2, y - th // 2), text, font=font, fill=fill)


def wrap_line(draw: ImageDraw.ImageDraw, pts, fill, width: int):
    """Draws polyline wrapped seamlessly across the [X0, X1] label seam."""
    for shift in (-W_LABEL, 0, W_LABEL):
        shifted = [(x + shift, y) for x, y in pts]
        draw.line(shifted, fill=fill, width=width)


def draw_motif(draw_alb, draw_spot, spec):
    motif = spec["motif"]
    acc = spec["accent"]
    dark = spec["accent_dark"]

    if motif == "peachy_swirls":
        for k in range(6):
            pts = []
            for i in range(65):
                t = i / 64.0
                x = X0 + t * W_LABEL
                y = Y_TOP + 220 + k * 155 + math.sin(t * 2.0 * math.pi * 2.0 + k * 0.9) * 55
                pts.append((x, y))
            wrap_line(draw_alb, pts, dark + (48,) if len(dark) == 3 else dark, 5)
            wrap_line(draw_spot, pts, 255, 5)
    elif motif == "ruby_facets":
        for k in range(12):
            cx = X0 + (k + 0.5) * (W_LABEL / 12.0)
            cy = Y_TOP + 420 + (k % 3) * 240
            poly = [(cx, cy - 110), (cx + 75, cy), (cx, cy + 110), (cx - 75, cy), (cx, cy - 110)]
            wrap_line(draw_alb, poly, acc, 4)
            wrap_line(draw_spot, poly, 255, 4)
    elif motif == "electric_slashes":
        for k in range(10):
            bx = X0 + k * (W_LABEL / 10.0)
            pts = [(bx, Y_TOP + 120), (bx + 90, Y_TOP + 540), (bx + 35, Y_TOP + 960), (bx + 110, Y_BOT - 120)]
            wrap_line(draw_alb, pts, dark, 6)
            wrap_line(draw_spot, pts, 255, 6)
    elif motif == "silver_filigree":
        for k in range(8):
            pts = []
            for i in range(65):
                t = i / 64.0
                x = X0 + t * W_LABEL
                y = Y_TOP + 180 + k * 145 + math.cos(t * 2.0 * math.pi * 3.0 + k) * 42
                pts.append((x, y))
            wrap_line(draw_alb, pts, acc, 3)
            wrap_line(draw_spot, pts, 255, 3)
    elif motif == "pandora_arcs":
        for k in range(7):
            pts = []
            for i in range(65):
                t = i / 64.0
                x = X0 + t * W_LABEL
                y = Y_TOP + 200 + k * 150 + math.sin(t * 2.0 * math.pi * 2.0 + k * 1.1) * 70
                pts.append((x, y))
            wrap_line(draw_alb, pts, acc, 4)
            wrap_line(draw_spot, pts, 255, 4)


def draw_back_nutrition_panel(draw: ImageDraw.ImageDraw, spec):
    """Draws realistic back-of-can nutrition & barcode micro-details near the seam."""
    f_head = load_font(FONT_BOLD, 24)
    f_body = load_font(FONT_REG, 19)
    fg = spec["text_main"]
    acc = spec["accent"]

    px = X0 + 110
    py = Y_TOP + 340
    draw.rectangle((px, py, px + 260, py + 430), outline=acc, width=3)
    draw.text((px + 18, py + 16), "NUTRITION FACTS", font=f_head, fill=fg)
    draw.line((px + 14, py + 52, px + 246, py + 52), fill=acc, width=2)
    rows = [
        ("Serving Size", "500 ml"),
        ("Energy", "45 kJ / 10 kcal"),
        ("Sugars", "0 g"),
        ("Caffeine", "150 mg"),
        ("Taurine", "2000 mg"),
        ("Vitamins", "B3, B5, B6, B12"),
    ]
    for idx, (k, v) in enumerate(rows):
        ry = py + 72 + idx * 42
        draw.text((px + 18, ry), k, font=f_body, fill=fg)
        draw.text((px + 145, ry), v, font=f_body, fill=acc)

    # Barcode block on opposite back flank
    bx = X1 - 320
    by = Y_TOP + 540
    draw.rectangle((bx, by, bx + 200, by + 130), fill=(245, 245, 245))
    rng = np.random.default_rng(hash(spec["id"]) & 0xFFFF)
    cx = bx + 16
    while cx < bx + 184:
        bw = int(rng.choice([2, 4, 6]))
        draw.rectangle((cx, by + 12, min(cx + bw, bx + 184), by + 108), fill=(15, 15, 15))
        cx += bw + int(rng.choice([3, 5, 7]))


def generate_flavour_set(spec):
    out_dir = os.path.join(FLAVOUR_TEX_DIR, spec["id"])
    os.makedirs(out_dir, exist_ok=True)

    # Vertical gradient background across [Y_TOP, Y_BOT]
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

    # Subtle radial spotlight behind the central 3D claw emblem (x=1024, y=640)
    yy, xx = np.mgrid[Y_TOP:Y_BOT, X0:X1]
    dist = np.sqrt(((xx - X_CENTER) / 360.0) ** 2 + ((yy - 640.0) / 460.0) ** 2)
    halo = np.clip(1.0 - dist, 0.0, 1.0) ** 2.0
    accent_c = np.array(spec["accent"], dtype=np.float32)
    region = arr[Y_TOP:Y_BOT, X0:X1].astype(np.float32)
    region = region * (1.0 - halo[..., None] * 0.14) + accent_c * (halo[..., None] * 0.14)
    arr[Y_TOP:Y_BOT, X0:X1] = np.clip(region, 0, 255).astype(np.uint8)

    alb_img = Image.fromarray(arr, mode="RGB")
    spot_mask = Image.new("L", (SIZE, SIZE), 0)

    draw_alb = ImageDraw.Draw(alb_img)
    draw_spot = ImageDraw.Draw(spot_mask)

    # Decorative wrap-around motifs
    draw_motif(draw_alb, draw_spot, spec)

    # Top & bottom metallic rim accent bands
    for band_y in (Y_TOP + 22, Y_BOT - 30):
        draw_alb.rectangle((X0, band_y, X1, band_y + 10), fill=spec["accent"])
        draw_spot.rectangle((X0, band_y, X1, band_y + 10), fill=255)

    # Top series header
    f_series = load_font(FONT_BOLD, 34)
    draw_centered_text(draw_alb, X_CENTER, Y_TOP + 86, spec["series"], f_series, spec["accent"])
    draw_centered_text(draw_spot, X_CENTER, Y_TOP + 86, spec["series"], f_series, 255)

    # Hero typography cleanly positioned BELOW the 3D Can_ClawEmblem (y=1135..1470)
    f_brand = load_font(FONT_COND, 108)
    f_sub = load_font(FONT_BOLD, 42)
    f_flav = load_font(FONT_BOLD, 56)
    f_tag = load_font(FONT_REG, 26)
    f_vol = load_font(FONT_MONO, 24)

    draw_centered_text(draw_alb, X_CENTER, 1175, spec["brand"], f_brand, spec["text_main"])
    draw_centered_text(draw_spot, X_CENTER, 1175, spec["brand"], f_brand, 255)

    draw_centered_text(draw_alb, X_CENTER, 1252, spec["sub"], f_sub, spec["accent"])
    draw_centered_text(draw_spot, X_CENTER, 1252, spec["sub"], f_sub, 255)

    draw_centered_text(draw_alb, X_CENTER, 1332, spec["flavour"], f_flav, spec["text_main"])
    draw_centered_text(draw_spot, X_CENTER, 1332, spec["flavour"], f_flav, 255)

    draw_centered_text(draw_alb, X_CENTER, 1396, spec["tagline"], f_tag, spec["accent"])
    draw_centered_text(draw_alb, X_CENTER, 1455, "500 ml e", f_vol, spec["text_main"])

    # Back-of-can packaging details
    draw_back_nutrition_panel(draw_alb, spec)

    alb_img.save(os.path.join(out_dir, "label_albedo.png"))

    # Spot-varnish roughness & metallic maps driven by spot_mask
    spot_np = np.array(spot_mask, dtype=np.float32) / 255.0
    rng = np.random.default_rng(500 + len(spec["id"]))
    grain = rng.normal(0.0, 4.0, (SIZE, SIZE)).astype(np.float32)

    rgh_np = np.clip(spec["base_roughness"] * (1.0 - spot_np) + 42.0 * spot_np + grain, 20, 235).astype(np.uint8)
    Image.fromarray(rgh_np, mode="L").save(os.path.join(out_dir, "label_roughness.png"))

    met_np = np.clip(spec["base_metallic"] * (1.0 - spot_np) + 215.0 * spot_np, 0, 255).astype(np.uint8)
    Image.fromarray(met_np, mode="L").save(os.path.join(out_dir, "label_metallic.png"))

    # Subtle tactile emboss normal map from spot_mask + micro-grain
    height = spot_np * 1.0 + (grain / 255.0) * 0.25
    dy, dx = np.gradient(height)
    nx = -dx * 2.2
    ny = -dy * 2.2
    nz = np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    nrm_rgb = np.stack([
        ((0.5 + 0.5 * (nx / norm)) * 255.0),
        ((0.5 + 0.5 * (ny / norm)) * 255.0),
        ((0.5 + 0.5 * (nz / norm)) * 255.0),
    ], axis=-1).clip(0, 255).astype(np.uint8)
    Image.fromarray(nrm_rgb, mode="RGB").save(os.path.join(out_dir, "label_normal.png"))


def generate_tuned_condensation_albedo():
    """
    Generates a subtle, non-obscuring condensation albedo map (condensation_albedo_subtle.png)
    with low diffuse opacity so droplets catch specular rim highlights via normal/roughness
    without obscuring label typography.
    """
    src = os.path.join(TEX_ROOT, "condensation_albedo.png")
    dst = os.path.join(TEX_ROOT, "condensation_albedo_subtle.png")
    img = Image.open(src).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    h, w, _ = arr.shape
    # Keep neutral water tint and low diffuse alpha so specular highlights do the work
    arr[..., 0] = 200.0
    arr[..., 1] = 212.0
    arr[..., 2] = 224.0
    arr[..., 3] = np.clip(arr[..., 3] * 0.16, 0.0, 42.0)

    # Gently attenuate droplet alpha over the front-lower typography zone
    yy, xx = np.mgrid[0:h, 0:w]
    u = xx / float(w)
    v = 1.0 - (yy / float(h))
    in_text_zone = (np.abs(u - 0.5) < 0.22) & (v > 0.05) & (v < 0.42)
    arr[in_text_zone, 3] *= 0.45

    Image.fromarray(arr.astype(np.uint8), mode="RGBA").save(dst)


def main():
    os.makedirs(FLAVOUR_TEX_DIR, exist_ok=True)
    for spec in FLAVOUR_SPECS:
        generate_flavour_set(spec)
        print(f"[11_generate_flavour_textures] Generated 2048x2048 PBR set for {spec['id']}")
    generate_tuned_condensation_albedo()
    print("[11_generate_flavour_textures] Generated tuned condensation_albedo_subtle.png")


if __name__ == "__main__":
    main()
