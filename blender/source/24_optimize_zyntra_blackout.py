"""
24_optimize_zyntra_blackout.py
Optimizes Energy_drink_commercial_storyboard_82db7342.mp4 into:
  - public/cinematic-videos/zyntra-blackout.mp4 (1280x720, 24fps, H.264, gopsize=4, 0 B-frames)
  - public/cinematic-videos/zyntra-blackout-poster.jpg (frame 1)
Leaves reference-animations/ untouched.
"""

import os
import bpy

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC_PATH = os.path.join(
    PROJECT_ROOT,
    "reference-animations",
    "Energy_drink_commercial_storyboard_82db7342.mp4",
)
OUT_DIR = os.path.join(PROJECT_ROOT, "public", "cinematic-videos")
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.sequence_editor_create()
strip = scene.sequence_editor.sequences.new_movie(
    name="zyntra-blackout",
    filepath=SRC_PATH,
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

# 1. Poster JPG (frame 1)
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 90
scene.render.filepath = os.path.join(OUT_DIR, "zyntra-blackout-poster.jpg")
scene.frame_set(1)
bpy.ops.render.render(write_still=True)

# 2. Scrub-optimized H.264 MP4
scene.render.image_settings.file_format = "FFMPEG"
scene.render.ffmpeg.format = "MPEG4"
scene.render.ffmpeg.codec = "H264"
scene.render.ffmpeg.constant_rate_factor = "HIGH"
scene.render.ffmpeg.ffmpeg_preset = "GOOD"
scene.render.ffmpeg.gopsize = 4
scene.render.ffmpeg.use_max_b_frames = True
scene.render.ffmpeg.max_b_frames = 0
scene.render.ffmpeg.audio_codec = "NONE"

out_mp4 = os.path.join(OUT_DIR, "zyntra-blackout.mp4")
scene.render.filepath = out_mp4
bpy.ops.render.render(animation=True)
print(f"OK: zyntra-blackout.mp4 -> {frame_end} frames, {os.path.getsize(out_mp4)/1024/1024:.2f} MB")

