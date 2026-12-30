"""
Optimize the 4 Google Flow reference MP4s for instant scroll-scrubbing:
- Preserves 1280x720 resolution and original visual content
- H.264 + YUV420p + short keyframe interval (gopsize=4, max_b_frames=0)
- Extracts exact frame-1 poster JPG for each video
- Leaves reference-animations/ completely untouched
"""

import os
import bpy

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
REF_DIR = os.path.join(PROJECT_ROOT, "reference-animations")
OUT_DIR = os.path.join(PROJECT_ROOT, "public", "cinematic-videos")
os.makedirs(OUT_DIR, exist_ok=True)

MAPPING = [
    ("Beverage_can_fracture_liquid_exp\u2026_1df6d15e.mp4", "violet-fracture-explosion"),
    ("Beverage_commercial_with_energy_\u2026_312ba0d2.mp4", "zero-ultra-amber-burst"),
    ("Energy_drink_can_splitting_open_91ae63b5.mp4", "pandora-can-split"),
    ("Monster_energy_can_explosion_03740428.mp4", "gojo-violet-eruption"),
]

for src_name, out_slug in MAPPING:
    src_path = os.path.join(REF_DIR, src_name)
    if not os.path.exists(src_path):
        raise FileNotFoundError(src_path)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.sequence_editor_create()
    seq = scene.sequence_editor

    strip = seq.sequences.new_movie(
        name=out_slug,
        filepath=src_path,
        channel=1,
        frame_start=1,
    )
    frame_end = max(1, int(strip.frame_final_duration))

    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100
    scene.render.fps = 24
    scene.frame_start = 1
    scene.frame_end = frame_end
    scene.view_settings.view_transform = "Standard"

    # 1. Extract frame-1 poster JPG
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 90
    poster_path = os.path.join(OUT_DIR, f"{out_slug}-poster.jpg")
    scene.render.filepath = poster_path
    scene.frame_set(1)
    bpy.ops.render.render(write_still=True)

    # 2. Export scrub-optimized H.264 MP4 (short GOP=4, 0 B-frames for instant reverse seek)
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.ffmpeg.gopsize = 4
    scene.render.ffmpeg.use_max_b_frames = True
    scene.render.ffmpeg.max_b_frames = 0
    scene.render.ffmpeg.audio_codec = "NONE"

    mp4_path = os.path.join(OUT_DIR, f"{out_slug}.mp4")
    scene.render.filepath = mp4_path
    bpy.ops.render.render(animation=True)
    print(f"OK: {out_slug} -> {frame_end} frames, {os.path.getsize(mp4_path)/1024/1024:.2f} MB")

