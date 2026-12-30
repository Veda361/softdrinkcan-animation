# Phase 2.7 — Animation Performance & Lifecycle Report

- **Zero Per-Frame React State**: GSAP opening, camera preset, pull-tab, and ScrollTrigger timelines mutate Three.js `Object3D` refs and `sharedCameraGoal` directly; React state only updates on discrete chapter boundary crossings (`0..5`) and flavour selection.
- **Cleanup & Leak Prevention**: Every `gsap.core.Timeline`, `gsap.core.Tween`, and `ScrollTrigger` is explicitly killed on effect cleanup and component unmount.
- **Live Browser FPS / Draw Calls**: Not measured on this headless host (Chrome DevTools unavailable).

