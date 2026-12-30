import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type * as THREE from 'three';
import type { FlavourMotion } from '@/config/flavours/schema';
import type { CameraPreset } from '@/state/experienceStore';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ProductTimelineTargets {
  rootGroup: THREE.Group;
}

export interface CameraGoalState {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
}

export function getCameraPresetGoal(
  preset: CameraPreset,
  viewportWidth: number,
  viewportHeight: number
): CameraGoalState {
  const aspect = viewportWidth / Math.max(viewportHeight, 1);
  const baseDist =
    viewportWidth < 640
      ? 0.52
      : viewportWidth < 1024
        ? 0.43
        : viewportWidth < 1440
          ? 0.36
          : 0.33;

  const editorialOffsetX = aspect >= 1.2 && preset !== 'macro' ? -0.042 : 0;

  switch (preset) {
    case 'three-quarter':
      return {
        x: editorialOffsetX + baseDist * 0.42,
        y: 0.045,
        z: baseDist * 0.88,
        lookX: editorialOffsetX,
        lookY: 0.0,
      };
    case 'side':
      return {
        x: baseDist * 0.92,
        y: 0.02,
        z: baseDist * 0.22,
        lookX: editorialOffsetX,
        lookY: 0.0,
      };
    case 'macro':
      return {
        x: 0.032,
        y: 0.042,
        z: 0.165,
        lookX: 0.0,
        lookY: 0.028,
      };
    case 'front':
    default:
      return {
        x: editorialOffsetX,
        y: 0.015,
        z: baseDist,
        lookX: editorialOffsetX,
        lookY: 0.0,
      };
  }
}

/**
 * 3-Scene Cinematic Opening Sequence:
 * Scene A — Dark Reveal (rim silhouette)
 * Scene B — Product Introduction (front claw & flavour reveal)
 * Scene C — Hero Presentation (three-quarter aluminium reflection settle)
 */
export function playOpeningSequenceTimeline(
  rootGroup: THREE.Group,
  cameraGoal: CameraGoalState,
  viewportWidth: number,
  viewportHeight: number,
  reducedMotion: boolean,
  onComplete: () => void
): gsap.core.Timeline {
  const frontGoal = getCameraPresetGoal('front', viewportWidth, viewportHeight);
  const heroGoal = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
  const tl = gsap.timeline({ onComplete });

  if (reducedMotion) {
    rootGroup.position.set(0, 0, 0);
    rootGroup.rotation.set(0.04, -0.2, 0.02);
    rootGroup.scale.set(1, 1, 1);
    Object.assign(cameraGoal, heroGoal);
    return tl;
  }

  // Initial dark-reveal pose
  rootGroup.position.set(0, -0.04, 0);
  rootGroup.rotation.set(0.08, -Math.PI * 0.65, 0.04);
  rootGroup.scale.set(0.92, 0.92, 0.92);
  cameraGoal.x = frontGoal.x - 0.08;
  cameraGoal.y = 0.08;
  cameraGoal.z = frontGoal.z * 1.28;
  cameraGoal.lookX = frontGoal.lookX;
  cameraGoal.lookY = 0.0;

  // Scene A: Dark Reveal -> rim silhouette rise
  tl.to(rootGroup.position, { y: 0, duration: 1.0, ease: 'power2.out' })
    .to(rootGroup.scale, { x: 1, y: 1, z: 1, duration: 1.0, ease: 'power2.out' }, '<')
    .to(
      cameraGoal,
      { z: frontGoal.z * 1.08, y: 0.025, duration: 1.0, ease: 'power2.out' },
      '<'
    )
    // Scene B: Product Introduction -> front claw & label reveal
    .to(rootGroup.rotation, {
      x: 0.04,
      y: -0.06,
      z: 0.01,
      duration: 1.15,
      ease: 'power3.inOut',
    })
    .to(
      cameraGoal,
      {
        x: frontGoal.x,
        y: frontGoal.y,
        z: frontGoal.z,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      '<'
    )
    // Scene C: Hero Presentation -> three-quarter settle
    .to(rootGroup.rotation, {
      x: 0.05,
      y: -0.22,
      z: 0.02,
      duration: 1.0,
      ease: 'power2.inOut',
    })
    .to(
      cameraGoal,
      {
        x: heroGoal.x,
        y: heroGoal.y,
        z: heroGoal.z,
        lookX: heroGoal.lookX,
        lookY: heroGoal.lookY,
        duration: 1.0,
        ease: 'power2.inOut',
      },
      '<'
    );

  return tl;
}

/**
 * Smooth GSAP camera preset transition (front, three-quarter, side, macro).
 */
export function playCameraPresetTimeline(
  cameraGoal: CameraGoalState,
  target: CameraGoalState,
  reducedMotion: boolean
): gsap.core.Tween {
  return gsap.to(cameraGoal, {
    x: target.x,
    y: target.y,
    z: target.z,
    lookX: target.lookX,
    lookY: target.lookY,
    duration: reducedMotion ? 0.2 : 0.95,
    ease: 'power3.inOut',
  });
}

/**
 * Restrained interactive pull-tab lift around its Blender local hinge pivot.
 */
export function playPullTabInteractionTimeline(
  pullTab: THREE.Object3D,
  reducedMotion: boolean,
  onComplete?: () => void
): gsap.core.Timeline {
  const tl = gsap.timeline({ onComplete });
  if (reducedMotion) {
    tl.to(pullTab.rotation, { x: -0.14, duration: 0.15, ease: 'power2.out' })
      .to(pullTab.rotation, { x: 0, duration: 0.2, ease: 'power2.inOut' });
    return tl;
  }

  tl.to(pullTab.rotation, { x: -0.28, duration: 0.26, ease: 'power2.out' })
    .to(pullTab.rotation, { x: -0.24, duration: 0.32, ease: 'sine.inOut' })
    .to(pullTab.rotation, { x: 0, duration: 0.42, ease: 'power2.inOut' });
  return tl;
}

/**
 * Plays the exit choreography before swapping the active flavour.
 */
export function playFlavourExitTimeline(
  targets: ProductTimelineTargets,
  reducedMotion: boolean,
  onComplete: () => void
): gsap.core.Timeline {
  const tl = gsap.timeline({ onComplete });

  if (reducedMotion) {
    tl.to(targets.rootGroup.scale, {
      x: 0.94,
      y: 0.94,
      z: 0.94,
      duration: 0.22,
      ease: 'power2.in',
    });
    return tl;
  }

  tl.to(targets.rootGroup.position, {
    y: -0.06,
    duration: 0.34,
    ease: 'power2.in',
  })
    .to(
      targets.rootGroup.rotation,
      {
        y: targets.rootGroup.rotation.y + Math.PI * 0.55,
        duration: 0.38,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      targets.rootGroup.scale,
      {
        x: 0.85,
        y: 0.85,
        z: 0.85,
        duration: 0.34,
        ease: 'power2.in',
      },
      '<'
    );

  return tl;
}

/**
 * Plays the hero entrance choreography for a newly mounted flavour.
 */
export function playFlavourEnterTimeline(
  targets: ProductTimelineTargets,
  motion: FlavourMotion,
  reducedMotion: boolean,
  onComplete: () => void
): gsap.core.Timeline {
  const [rx, ry, rz] = motion.heroRotationOffset;
  const tl = gsap.timeline({ onComplete });

  if (reducedMotion) {
    targets.rootGroup.position.set(0, 0, 0);
    targets.rootGroup.rotation.set(rx, ry, rz);
    tl.fromTo(
      targets.rootGroup.scale,
      { x: 0.94, y: 0.94, z: 0.94 },
      { x: 1, y: 1, z: 1, duration: 0.25, ease: 'power2.out' }
    );
    return tl;
  }

  targets.rootGroup.position.set(0, 0.08, 0);
  targets.rootGroup.rotation.set(rx, ry - Math.PI * 0.65, rz);
  targets.rootGroup.scale.set(0.85, 0.85, 0.85);

  tl.to(targets.rootGroup.position, {
    y: 0,
    duration: motion.enterDuration,
    ease: motion.enterEase,
  })
    .to(
      targets.rootGroup.rotation,
      {
        x: rx,
        y: ry,
        z: rz,
        duration: motion.enterDuration,
        ease: motion.enterEase,
      },
      '<'
    )
    .to(
      targets.rootGroup.scale,
      {
        x: 1,
        y: 1,
        z: 1,
        duration: motion.enterDuration * 0.85,
        ease: motion.enterEase,
      },
      '<'
    );

  return tl;
}

/**
 * 6-Chapter Scroll-Driven Storytelling Choreography via GSAP ScrollTrigger.
 * Mutates Three.js refs directly without triggering React state updates per frame.
 */
export function createScrollStoryTrigger(
  triggerElement: HTMLElement,
  rootGroup: THREE.Group,
  cameraGoal: CameraGoalState,
  viewportWidth: number,
  viewportHeight: number,
  onChapterChange: (chapter: number) => void
): ScrollTrigger {
  const front = getCameraPresetGoal('front', viewportWidth, viewportHeight);
  const macro = getCameraPresetGoal('macro', viewportWidth, viewportHeight);
  const side = getCameraPresetGoal('side', viewportWidth, viewportHeight);
  const hero = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);

  let lastChapter = -1;

  return ScrollTrigger.create({
    trigger: triggerElement,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.8,
    onUpdate: (self) => {
      const p = self.progress;
      const chapter = Math.min(5, Math.floor(p * 6));
      if (chapter !== lastChapter) {
        lastChapter = chapter;
        onChapterChange(chapter);
      }

      // Smoothly interpolate rotation and camera across 6 chapters
      if (p < 0.2) {
        // 1. Hero reveal -> 2. Claw close-up
        const t = p / 0.2;
        cameraGoal.x = gsap.utils.interpolate(front.x, macro.x, t);
        cameraGoal.y = gsap.utils.interpolate(front.y, macro.y, t);
        cameraGoal.z = gsap.utils.interpolate(front.z, macro.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(front.lookX, macro.lookX, t);
        cameraGoal.lookY = gsap.utils.interpolate(front.lookY, macro.lookY, t);
        rootGroup.rotation.y = gsap.utils.interpolate(-0.1, 0.0, t);
      } else if (p < 0.4) {
        // 3. Aluminium & condensation side detail
        const t = (p - 0.2) / 0.2;
        cameraGoal.x = gsap.utils.interpolate(macro.x, side.x, t);
        cameraGoal.y = gsap.utils.interpolate(macro.y, side.y, t);
        cameraGoal.z = gsap.utils.interpolate(macro.z, side.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(macro.lookX, side.lookX, t);
        cameraGoal.lookY = gsap.utils.interpolate(macro.lookY, side.lookY, t);
      } else if (p < 0.7) {
        // 4. Full product rotation showcase
        const t = (p - 0.4) / 0.3;
        cameraGoal.x = gsap.utils.interpolate(side.x, front.x, t);
        cameraGoal.y = gsap.utils.interpolate(side.y, front.y, t);
        cameraGoal.z = gsap.utils.interpolate(side.z, front.z, t);
        rootGroup.rotation.y = t * Math.PI * 2.0;
      } else {
        // 5. Flavour exploration -> 6. Final hero presentation
        const t = (p - 0.7) / 0.3;
        cameraGoal.x = gsap.utils.interpolate(front.x, hero.x, t);
        cameraGoal.y = gsap.utils.interpolate(front.y, hero.y, t);
        cameraGoal.z = gsap.utils.interpolate(front.z, hero.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(front.lookX, hero.lookX, t);
        cameraGoal.lookY = gsap.utils.interpolate(front.lookY, hero.lookY, t);
        rootGroup.rotation.y = gsap.utils.interpolate(0.0, -0.22, t);
      }
    },
  });
}
