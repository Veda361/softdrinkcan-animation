"""
04_generate_pbr_textures.py
Generates deterministic, power-of-two PBR textures under blender/textures/
using Blender's bundled numpy and bpy.data.images.
"""

import os
import numpy as np
import bpy

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
TEX_DIR = os.path.join(PROJECT_ROOT, "blender", "textures")


def save_rgba_image(name: str, filepath: str, rgba: np.ndarray, colorspace: str = "sRGB"):
    h, w, _ = rgba.shape
    img = bpy.data.images.new(name=name, width=w, height=h, alpha=True)
    img.colorspace_settings.name = colorspace
    # Blender expects flat float32 array in bottom-to-top order
    img.pixels.foreach_set(np.clip(rgba, 0.0, 1.0).astype(np.float32).ravel())
    img.filepath_raw = filepath
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def generate_brushed_metal_textures():
    size = 512
    rng = np.random.default_rng(42)

    # Horizontal brushed streaks (circumferential on cylindrical UVs)
    row_streaks = rng.normal(0.0, 1.0, (size, 1))
    fine_noise = rng.normal(0.0, 0.35, (size, size))
    # Smooth horizontally to create brushed grain
    kernel = np.ones(15) / 15.0
    streaks = np.apply_along_axis(lambda r: np.convolve(np.pad(r, 7, mode="wrap"), kernel, mode="valid"), 1, fine_noise)
    height = 0.6 * row_streaks + 0.4 * streaks
    height = (height - height.min()) / (height.max() - height.min() + 1e-8)

    # Albedo: subtle brushed aluminium variation around 0.84
    albedo_val = 0.80 + 0.07 * height
    albedo = np.stack([albedo_val, albedo_val * 1.005, albedo_val * 1.015, np.ones_like(albedo_val)], axis=-1)
    save_rgba_image("metal_brushed_albedo", os.path.join(TEX_DIR, "metal_brushed_albedo.png"), albedo, "sRGB")

    # Roughness: 0.19 .. 0.29
    rough_val = 0.19 + 0.10 * (1.0 - height)
    rough = np.stack([rough_val, rough_val, rough_val, np.ones_like(rough_val)], axis=-1)
    save_rgba_image("metal_brushed_roughness", os.path.join(TEX_DIR, "metal_brushed_roughness.png"), rough, "Non-Color")

    # Normal map from heightfield gradients (wrapping)
    dy, dx = np.gradient(height)
    strength = 0.65
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    normal_rgb = np.stack([0.5 + 0.5 * (nx / norm), 0.5 + 0.5 * (ny / norm), 0.5 + 0.5 * (nz / norm), np.ones_like(height)], axis=-1)
    save_rgba_image("metal_brushed_normal", os.path.join(TEX_DIR, "metal_brushed_normal.png"), normal_rgb, "Non-Color")


def generate_label_base_textures():
    size = 1024
    rng = np.random.default_rng(101)

    # Neutral printed-can basecoat (no brand artwork)
    micro = rng.normal(0.0, 0.015, (size, size))
    albedo_val = np.clip(0.86 + micro, 0.0, 1.0)
    albedo = np.stack([albedo_val, albedo_val, albedo_val, np.ones_like(albedo_val)], axis=-1)
    save_rgba_image("label_base_albedo", os.path.join(TEX_DIR, "label_base_albedo.png"), albedo, "sRGB")

    # Satin-matte printed roughness (~0.34)
    rough_val = np.clip(0.34 + micro * 1.5, 0.0, 1.0)
    rough = np.stack([rough_val, rough_val, rough_val, np.ones_like(rough_val)], axis=-1)
    save_rgba_image("label_base_roughness", os.path.join(TEX_DIR, "label_base_roughness.png"), rough, "Non-Color")

    # Subtle metallic under-sheen (~0.55)
    metal_val = np.full((size, size), 0.55, dtype=np.float32)
    metal = np.stack([metal_val, metal_val, metal_val, np.ones_like(metal_val)], axis=-1)
    save_rgba_image("label_base_metallic", os.path.join(TEX_DIR, "label_base_metallic.png"), metal, "Non-Color")

    # Flat-ish micro-grain normal
    nx = -np.gradient(micro, axis=1) * 0.4
    ny = -np.gradient(micro, axis=0) * 0.4
    nz = np.ones_like(micro)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    normal_rgb = np.stack([0.5 + 0.5 * (nx / norm), 0.5 + 0.5 * (ny / norm), 0.5 + 0.5 * (nz / norm), np.ones_like(micro)], axis=-1)
    save_rgba_image("label_base_normal", os.path.join(TEX_DIR, "label_base_normal.png"), normal_rgb, "Non-Color")


def generate_condensation_textures():
    size = 1024
    rng = np.random.default_rng(777)

    height = np.zeros((size, size), dtype=np.float32)
    alpha = np.zeros((size, size), dtype=np.float32)

    # Multi-scale droplets: (count, min_r_px, max_r_px, squash_y)
    tiers = [
        (45, 11.0, 19.0, 1.25),   # Large primary droplets (slightly elongated vertically)
        (160, 5.0, 10.0, 1.12),   # Medium droplets
        (650, 1.8, 4.5, 1.00),    # Fine mist micro-droplets
    ]

    yy, xx = np.mgrid[0:size, 0:size]
    for count, r_min, r_max, squash_y in tiers:
        for _ in range(count):
            cx = rng.uniform(0, size)
            cy = rng.uniform(0, size)
            r = rng.uniform(r_min, r_max)

            # Toroidal wrap distance for seamless tiling
            dx = (xx - cx + size * 0.5) % size - size * 0.5
            dy = ((yy - cy + size * 0.5) % size - size * 0.5) / squash_y
            dist = np.sqrt(dx * dx + dy * dy) / r

            mask = dist < 1.0
            dome = np.zeros_like(dist)
            dome[mask] = np.sqrt(np.maximum(0.0, 1.0 - dist[mask] ** 2)) * (r / 19.0)
            height = np.maximum(height, dome)
            # Soft anti-aliased droplet edge
            edge_alpha = np.clip((1.0 - dist) * 6.0, 0.0, 1.0)
            alpha = np.maximum(alpha, edge_alpha)

    # Droplet albedo (clear water tint with alpha mask)
    albedo = np.stack([
        np.full_like(alpha, 0.94),
        np.full_like(alpha, 0.97),
        np.full_like(alpha, 1.00),
        alpha * 0.72,
    ], axis=-1)
    save_rgba_image("condensation_albedo", os.path.join(TEX_DIR, "condensation_albedo.png"), albedo, "sRGB")

    # Roughness: wet droplets are glossy (0.04), dry gaps higher
    rough_val = np.where(alpha > 0.1, 0.04, 0.35)
    rough = np.stack([rough_val, rough_val, rough_val, np.ones_like(rough_val)], axis=-1)
    save_rgba_image("condensation_roughness", os.path.join(TEX_DIR, "condensation_roughness.png"), rough, "Non-Color")

    # Normal map from droplet domes
    dy, dx = np.gradient(height)
    strength = 4.5
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(height)
    norm = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    normal_rgb = np.stack([0.5 + 0.5 * (nx / norm), 0.5 + 0.5 * (ny / norm), 0.5 + 0.5 * (nz / norm), np.ones_like(height)], axis=-1)
    save_rgba_image("condensation_normal", os.path.join(TEX_DIR, "condensation_normal.png"), normal_rgb, "Non-Color")


def main():
    os.makedirs(TEX_DIR, exist_ok=True)
    generate_brushed_metal_textures()
    generate_label_base_textures()
    generate_condensation_textures()
    print(f"[04_generate_pbr_textures] Generated all PBR textures in {TEX_DIR}")


if __name__ == "__main__":
    main()

