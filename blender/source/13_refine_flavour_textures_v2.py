"""
13_refine_flavour_textures_v2.py
Phase 2.3.1 — Generates refined 2048x2048 flavour label PBR textures (removing
regulatory/nutrition claims, upgrading Peachy Keen botanical motifs, improving
typography contrast), per-flavour 1024x1024 SDF edge-defined claw_albedo.png,
and spatially controlled 1024x1024 condensation_v2 maps.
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
FONT_MONO = "/usr/share/fonts/truetype/ubuntu/UbuntuMono-B.ttf"

# Exact SDF claw contours from Phase 2.2.2
UV_X_MIN, UV_X_MAX = -0.020, 0.020
UV_Z_MIN, UV_Z_MAX = -0.036, 0.048
CLAW_CONTOURS = [
    [
        (-0.0082, -0.0275), (-0.0072, -0.0200), (-0.0066, -0.0120), (-0.0076, -0.0055),
        (-0.0062,  0.0015), (-0.0068,  0.0085), (-0.0058,  0.0160), (-0.0070,  0.0225),
        (-0.0059,  0.0295), (-0.0068,  0.0355), (-0.0054,  0.0402), (-0.0088,  0.0428),
        (-0.0118,  0.0412), (-0.0172,  0.0452), (-0.0156,  0.0398), (-0.0124,  0.0368),
        (-0.0114,  0.0315), (-0.0128,  0.0255), (-0.0112,  0.0190), (-0.0122,  0.0115),
        (-0.0108,  0.0045), (-0.0119, -0.0030), (-0.0104, -0.0105), (-0.0108, -0.0175),
        (-0.0094, -0.0230),
    ],
    [
        (-0.0005, -0.0340), ( 0.0012, -0.0255), ( 0.0022, -0.0165), ( 0.0014, -0.0090),
        ( 0.0028, -0.0010), ( 0.0022,  0.0070), ( 0.0036,  0.0155), ( 0.0024,  0.0230),
        ( 0.0035,  0.0310), ( 0.0028,  0.0375), ( 0.0056,  0.0436), ( 0.0020,  0.0432),
        (-0.0008,  0.0462), (-0.0042,  0.0422), (-0.0064,  0.0435), (-0.0040,  0.0365),
        (-0.0028,  0.0295), (-0.0040,  0.0215), (-0.0025,  0.0135), (-0.0036,  0.0055),
        (-0.0024, -0.0025), (-0.0032, -0.0110), (-0.0020, -0.0195), (-0.0016, -0.0270),
    ],
    [
        ( 0.0086, -0.0255), ( 0.0104, -0.0180), ( 0.0114, -0.0100), ( 0.0106, -0.0025),
        ( 0.0120,  0.0055), ( 0.0112,  0.0135), ( 0.0126,  0.0215), ( 0.0116,  0.0290),
        ( 0.0128,  0.0355), ( 0.0174,  0.0438), ( 0.0132,  0.0425), ( 0.0102,  0.0440),
        ( 0.0070,  0.0395), ( 0.0062,  0.0335), ( 0.0076,  0.0265), ( 0.0064,  0.0185),
        ( 0.0078,  0.0105), ( 0.0066,  0.0020), ( 0.0080, -0.0065), ( 0.0072, -0.0145),
        ( 0.0080, -0.0205),
    ],
]

FLAVOUR_SPECS = [
    {
        "id": "ultra_peachy_keen",
        "series": "CONCEPT EDITION  •  PEACH",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA PEACHY KEEN",
        "tagline": "SUN-RIPENED PEACH  •  CRISP FINISH",
        "bg_top": (242, 162, 112),
        "bg_mid": (228, 126, 76),
        "bg_bot": (176, 78, 42),
        "accent": (124, 40, 14),
        "accent_light": (255, 232, 212),
        "text_main": (255, 250, 245),
        "text_shadow": (96, 32, 12),
        "motif": "peach_botanical",
        "base_roughness": 116,
        "base_metallic": 95,
        "claw_edge": (0.14, 0.04, 0.015),
        "claw_center": (0.96, 0.78, 0.56),
    },
    {
        "id": "ultra_fantasy_ruby_red",
        "series": "CONCEPT EDITION  •  RUBY",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ULTRA FANTASY RUBY RED",
        "tagline": "RUBY GRAPEFRUIT  •  ELECTRIC CITRUS",
        "bg_top": (236, 78, 144),
        "bg_mid": (206, 34, 102),
        "bg_bot": (132, 14, 58),
        "accent": (255, 218, 236),
        "accent_light": (255, 236, 246),
        "text_main": (255, 248, 252),
        "text_shadow": (74, 8, 36),
        "motif": "ruby_facets",
        "base_roughness": 88,
        "base_metallic": 115,
        "claw_edge": (0.16, 0.02, 0.09),
        "claw_center": (0.96, 0.84, 0.90),
    },
    {
        "id": "original_green",
        "series": "CONCEPT EDITION  •  CLASSIC",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ORIGINAL GREEN",
        "tagline": "HIGH-VOLTAGE CITRUS  •  500 ML",
        "bg_top": (16, 20, 18),
        "bg_mid": (9, 12, 10),
        "bg_bot": (5, 7, 6),
        "accent": (46, 224, 64),
        "accent_light": (160, 250, 170),
        "text_main": (244, 252, 246),
        "text_shadow": (4, 10, 6),
        "motif": "electric_slashes",
        "base_roughness": 78,
        "base_metallic": 65,
        "claw_edge": (0.015, 0.14, 0.02),
        "claw_center": (0.055, 0.72, 0.075),
    },
    {
        "id": "ultra_white",
        "series": "CONCEPT EDITION  •  SILVER",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "ZERO ULTRA",
        "tagline": "CRISP CITRUS  •  ULTRA CLEAN FINISH",
        "bg_top": (228, 234, 242),
        "bg_mid": (206, 214, 224),
        "bg_bot": (172, 182, 196),
        "accent": (58, 70, 86),
        "accent_light": (110, 124, 142),
        "text_main": (22, 28, 36),
        "text_shadow": (245, 248, 252),
        "motif": "silver_filigree",
        "base_roughness": 102,
        "base_metallic": 130,
        "claw_edge": (0.10, 0.12, 0.16),
        "claw_center": (0.64, 0.68, 0.74),
    },
    {
        "id": "blue_edition",
        "series": "CONCEPT EDITION  •  AZURE",
        "brand": "MONSTER",
        "sub": "ENERGY",
        "flavour": "BLUE RASPBERRY & MANDARIN",
        "tagline": "BIOLUMINESCENT CITRUS FUSION",
        "bg_top": (12, 42, 80),
        "bg_mid": (7, 24, 52),
        "bg_bot": (4, 12, 30),
        "accent": (36, 216, 244),
        "accent_light": (168, 244, 255),
        "text_main": (236, 252, 255),
        "text_shadow": (3, 10, 24),
        "motif": "pandora_arcs",
        "base_roughness": 82,
        "base_metallic": 155,
        "claw_edge": (0.015, 0.10, 0.18),
        "claw_center": (0.08, 0.78, 0.92),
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


def wrap_line(draw: ImageDraw.ImageDraw, pts, fill, width: int):
    for shift in (-W_LABEL, 0, W_LABEL):
        draw.line([(x + shift, y) for x, y in pts], fill=fill, width=width)


def wrap_ellipse_outline(draw: ImageDraw.ImageDraw, cx, cy, rx, ry, fill, width: int):
    for shift in (-W_LABEL, 0, W_LABEL):
        draw.ellipse((cx + shift - rx, cy - ry, cx + shift + rx, cy + ry), outline=fill, width=width)


def draw_motif(draw_alb, draw_spot, spec):
    motif = spec["motif"]
    acc = spec["accent"]
    acc_l = spec["accent_light"]

    if motif == "peach_botanical":
        # Sophisticated botanical petal rings & organic peach-blossom curves on flanks
        for k in range(5):
            cx = X0 + int((k + 0.5) * (W_LABEL / 5.0))
            if abs(cx - X_CENTER) < 340:
                continue  # keep front emblem zone clean
            cy = Y_TOP + 540 + (k % 2) * 260
            wrap_ellipse_outline(draw_alb, cx, cy, 130, 210, acc, 4)
            wrap_ellipse_outline(draw_alb, cx, cy, 92, 155, acc_l, 3)
            wrap_ellipse_outline(draw_spot, cx, cy, 130, 210, 255, 4)
    elif motif == "ruby_facets":
        for k in range(10):
            cx = X0 + (k + 0.5) * (W_LABEL / 10.0)
            if abs(cx - X_CENTER) < 280:
                continue
            cy = Y_TOP + 420 + (k % 3) * 230
            poly = [(cx, cy - 105), (cx + 70, cy), (cx, cy + 105), (cx - 70, cy), (cx, cy - 105)]
            wrap_line(draw_alb, poly, acc, 4)
            wrap_spot = [(cx, cy - 105), (cx + 70, cy), (cx, cy + 105), (cx - 70, cy), (cx, cy - 105)]
            wrap_line(draw_spot, wrap_spot, 255, 4)
    elif motif == "electric_slashes":
        for k in range(10):
            bx = X0 + k * (W_LABEL / 10.0)
            if abs(bx - X_CENTER) < 260:
                continue
            pts = [(bx, Y_TOP + 120), (bx + 85, Y_TOP + 540), (bx + 32, Y_TOP + 960), (bx + 105, Y_BOT - 120)]
            wrap_line(draw_alb, pts, (18, 92, 26), 5)
            wrap_line(draw_spot, pts, 255, 5)
    elif motif == "silver_filigree":
        for k in range(6):
            pts = []
            for i in range(65):
                t = i / 64.0
                x = X0 + t * W_LABEL
                y = Y_TOP + 210 + k * 170 + math.cos(t * 2.0 * math.pi * 3.0 + k) * 38
                pts.append((x, y))
            wrap_line(draw_alb, pts, acc_l, 3)
            wrap_line(draw_spot, pts, 255, 3)
    elif motif == "pandora_arcs":
        for k in range(6):
            pts = []
            for i in range(65):
                t = i / 64.0
                x = X0 + t * W_LABEL
                y = Y_TOP + 220 + k * 175 + math.sin(t * 2.0 * math.pi * 2.0 + k * 1.1) * 60
                pts.append((x, y))
            wrap_line(draw_alb, pts, acc, 3)
            wrap_line(draw_spot, pts, 255, 3)


def draw_back_concept_panel(draw: ImageDraw.ImageDraw, spec):
    """Non-claim concept packaging details on the rear flanks."""
    f_head = load_font(FONT_BOLD, 22)
    f_body = load_font(FONT_REG, 18)
    fg = spec["text_main"]
    acc = spec["accent"]

    px = X0 + 115
    py = Y_TOP + 420
    draw.rectangle((px, py, px + 250, py + 250), outline=acc, width=3)
    draw.text((px + 18, py + 18), "CONCEPT PACKAGING", font=f_head, fill=fg)
    draw.line((px + 14, py + 52, px + 236, py + 52), fill=acc, width=2)
    for idx, line in enumerate(["500 ml e", "SERVE CHILLED", "3D PRODUCT STUDY", "NON-COMMERCIAL"]):
        draw.text((px + 18, py + 72 + idx * 38), line, font=f_body, fill=fg)


def generate_flavour_label(spec):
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

    draw_motif(draw_alb, draw_spot, spec)

    # Top & bottom trim rules
    for band_y in (Y_TOP + 22, Y_BOT - 30):
        draw_alb.rectangle((X0, band_y, X1, band_y + 10), fill=spec["accent"])
        draw_spot.rectangle((X0, band_y, X1, band_y + 10), fill=255)

    # Top series header
    f_series = load_font(FONT_BOLD, 32)
    draw_centered_text(draw_alb, X_CENTER, Y_TOP + 84, spec["series"], f_series, spec["text_main"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, Y_TOP + 84, spec["series"], f_series, 255)

    # Hero typography below Can_ClawEmblem
    f_brand = load_font(FONT_COND, 108)
    f_sub = load_font(FONT_BOLD, 40)
    f_flav = load_font(FONT_BOLD, 54)
    f_tag = load_font(FONT_REG, 26)
    f_vol = load_font(FONT_MONO, 24)

    draw_centered_text(draw_alb, X_CENTER, 1170, spec["brand"], f_brand, spec["text_main"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1170, spec["brand"], f_brand, 255)

    draw_centered_text(draw_alb, X_CENTER, 1246, spec["sub"], f_sub, spec["accent"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1246, spec["sub"], f_sub, 255)

    draw_centered_text(draw_alb, X_CENTER, 1328, spec["flavour"], f_flav, spec["text_main"], spec["text_shadow"])
    draw_centered_text(draw_spot, X_CENTER, 1328, spec["flavour"], f_flav, 255)

    draw_centered_text(draw_alb, X_CENTER, 1394, spec["tagline"], f_tag, spec["accent_light"], spec["text_shadow"])
    draw_centered_text(draw_alb, X_CENTER, 1455, "500 ml e", f_vol, spec["text_main"], spec["text_shadow"])

    draw_back_concept_panel(draw_alb, spec)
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


def generate_flavour_claw_albedo(spec, dist_map):
    """Generates 1024x1024 SDF edge-defined claw_albedo.png tailored to each flavour."""
    out_dir = os.path.join(FLAVOUR_TEX_DIR, spec["id"])
    size = dist_map.shape[0]
    edge_blend = np.clip((dist_map - 0.00018) / 0.00032, 0.0, 1.0)
    rng = np.random.default_rng(900 + len(spec["id"]))
    grain = (rng.normal(0.0, 0.025, (1, size)) + rng.normal(0.0, 0.012, (size, size))).astype(np.float32)

    ec = spec["claw_edge"]
    cc = spec["claw_center"]
    r = (1.0 - edge_blend) * ec[0] + edge_blend * np.clip(cc[0] + grain * 0.25, 0.0, 1.0)
    g = (1.0 - edge_blend) * ec[1] + edge_blend * np.clip(cc[1] + grain * 0.25, 0.0, 1.0)
    b = (1.0 - edge_blend) * ec[2] + edge_blend * np.clip(cc[2] + grain * 0.25, 0.0, 1.0)
    rgba = np.stack([r, g, b, np.ones_like(r)], axis=-1).clip(0.0, 1.0)
    Image.fromarray((rgba * 255.0).astype(np.uint8), mode="RGBA").save(os.path.join(out_dir, "claw_albedo.png"))


def compute_claw_dist_map(size: int = 1024):
    u = np.linspace(0.0, 1.0, size, dtype=np.float32)
    v = np.linspace(0.0, 1.0, size, dtype=np.float32)
    uu, vv = np.meshgrid(u, v)
    px = UV_X_MIN + uu * (UV_X_MAX - UV_X_MIN)
    pz = UV_Z_MIN + vv * (UV_Z_MAX - UV_Z_MIN)
    min_d2 = np.full_like(px, 1e9, dtype=np.float32)
    for poly in CLAW_CONTOURS:
        n = len(poly)
        for i in range(n):
            ax, ay = poly[i]
            bx, by = poly[(i + 1) % n]
            abx, aby = bx - ax, by - ay
            ab2 = abx * abx + aby * aby + 1e-12
            t = np.clip(((px - ax) * abx + (pz - ay) * aby) / ab2, 0.0, 1.0)
            d2 = (px - (ax + t * abx)) ** 2 + (pz - (ay + t * aby)) ** 2
            min_d2 = np.minimum(min_d2, d2)
    return np.sqrt(min_d2)


def generate_controlled_condensation():
    """
    Generates spatially controlled 1024x1024 condensation_v2 textures:
    - Fine, realistic droplets concentrated near outer flanks & edges.
    - Heavily reduced over central emblem and front branding.
    - Low diffuse alpha so droplets read via specular normal refraction, not white spots.
    """
    size = 1024
    rng = np.random.default_rng(2026)
    height = np.zeros((size, size), dtype=np.float32)
    alpha = np.zeros((size, size), dtype=np.float32)

    yy, xx = np.mgrid[0:size, 0:size]
    # Can_Condensation has u_tile=2.0, v_tile=1.5; map conservatively & mask center-front
    for count, r_min, r_max, squash_y in [(22, 6.0, 9.5, 1.18), (95, 3.2, 5.8, 1.08), (360, 1.5, 3.0, 1.0)]:
        for _ in range(count):
            cx = rng.uniform(0, size)
            cy = rng.uniform(0, size)
            r = rng.uniform(r_min, r_max)
            dx = (xx - cx + size * 0.5) % size - size * 0.5
            dy = ((yy - cy + size * 0.5) % size - size * 0.5) / squash_y
            dist = np.sqrt(dx * dx + dy * dy) / r
            mask = dist < 1.0
            dome = np.zeros_like(dist)
            dome[mask] = np.sqrt(np.maximum(0.0, 1.0 - dist[mask] ** 2)) * (r / 9.5)
            height = np.maximum(height, dome)
            alpha = np.maximum(alpha, np.clip((1.0 - dist) * 6.0, 0.0, 1.0))

    # Spatial attenuation: keep droplets crisp on flanks, very subtle over front emblem & text
    u = xx / float(size)
    # Since u_tile=2.0, front (-Y) is at u_raw = 0.5 -> u_tiled = 1.0 (wraps at 0.0/1.0)
    dist_from_front = np.minimum(u, 1.0 - u)
    flank_factor = np.clip((dist_from_front - 0.14) / 0.18, 0.12, 1.0)
    alpha_final = np.clip(alpha * flank_factor * 0.20, 0.0, 0.22)

    alb_rgba = np.stack([
        np.full_like(alpha_final, 0.72),
        np.full_like(alpha_final, 0.78),
        np.full_like(alpha_final, 0.84),
        alpha_final,
    ], axis=-1)
    Image.fromarray((alb_rgba * 255.0).astype(np.uint8), mode="RGBA").save(os.path.join(TEX_ROOT, "condensation_albedo_v2.png"))

    rgh = np.where(alpha > 0.1, 0.05, 0.40)
    rgh_rgb = np.stack([rgh, rgh, rgh], axis=-1)
    Image.fromarray((rgh_rgb * 255.0).astype(np.uint8), mode="RGB").save(os.path.join(TEX_ROOT, "condensation_roughness_v2.png"))

    dy, dx = np.gradient(height * flank_factor)
    nx, ny, nz = -dx * 4.0, -dy * 4.0, np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    nrm_rgb = np.stack([(0.5 + 0.5 * nx / norm), (0.5 + 0.5 * ny / norm), (0.5 + 0.5 * nz / norm)], axis=-1).clip(0.0, 1.0)
    Image.fromarray((nrm_rgb * 255.0).astype(np.uint8), mode="RGB").save(os.path.join(TEX_ROOT, "condensation_normal_v2.png"))


def main():
    dist_map = compute_claw_dist_map(1024)
    for spec in FLAVOUR_SPECS:
        generate_flavour_label(spec)
        generate_flavour_claw_albedo(spec, dist_map)
        print(f"[13_refine_flavour_textures_v2] Generated v2 textures for {spec['id']}")
    generate_controlled_condensation()
    print("[13_refine_flavour_textures_v2] Generated condensation_v2 maps.")


if __name__ == "__main__":
    main()

