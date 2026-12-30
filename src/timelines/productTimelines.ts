import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type * as THREE from 'three';
import type { FlavourMotion } from '@/config/flavours/schema';
import type { CameraPreset } from '@/state/experienceStore';
import type { CanRigHandles } from '@/scene/models/ProductAssembly';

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

export interface LightingChoreoState {
  keyScale: number;
  fillScale: number;
  rimScale: number;
  ambientScale: number;
  greenEnergyPulse: number;
}

export const sharedLightingRig: LightingChoreoState = {
  keyScale: 1,
  fillScale: 1,
  rimScale: 1,
  ambientScale: 1,
  greenEnergyPulse: 0,
};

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
    case 'back':
      return {
        x: editorialOffsetX,
        y: 0.02,
        z: -baseDist,
        lookX: editorialOffsetX,
        lookY: 0.0,
      };
    case 'macro':
      return {
        x: 0.032,
        y: 0.042,
        z: viewportWidth < 640 ? 0.21 : 0.165,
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
 * 4-Scene Cinematic Hero Reveal:
 * Scene A — Darkness (near-black studio, silhouette rise)
 * Scene B — Energy Introduction (#95FF00 rim surge)
 * Scene C — Product Reveal (push-in & claw/label reveal)
 * Scene D — Hero Presentation (three-quarter settle)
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
    sharedLightingRig.keyScale = 1;
    sharedLightingRig.fillScale = 1;
    sharedLightingRig.rimScale = 1;
    sharedLightingRig.ambientScale = 1;
    sharedLightingRig.greenEnergyPulse = 0;
    return tl;
  }

  // Scene A: Darkness
  rootGroup.position.set(0, -0.045, 0);
  rootGroup.rotation.set(0.08, -Math.PI * 0.72, 0.04);
  rootGroup.scale.set(0.9, 0.9, 0.9);
  cameraGoal.x = frontGoal.x - 0.1;
  cameraGoal.y = 0.09;
  cameraGoal.z = frontGoal.z * 1.32;
  cameraGoal.lookX = frontGoal.lookX;
  cameraGoal.lookY = 0.0;

  sharedLightingRig.keyScale = 0.04;
  sharedLightingRig.fillScale = 0.05;
  sharedLightingRig.rimScale = 0.25;
  sharedLightingRig.ambientScale = 0.08;
  sharedLightingRig.greenEnergyPulse = 0.0;

  // Scene A -> Scene B: Energy Introduction
  tl.to(rootGroup.position, { y: -0.01, duration: 0.85, ease: 'power2.out' })
    .to(rootGroup.scale, { x: 0.97, y: 0.97, z: 0.97, duration: 0.85, ease: 'power2.out' }, '<')
    .to(
      sharedLightingRig,
      {
        rimScale: 1.65,
        greenEnergyPulse: 1.0,
        duration: 0.9,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      cameraGoal,
      { z: frontGoal.z * 1.12, y: 0.035, duration: 0.9, ease: 'power2.out' },
      '<'
    )
    // Scene C: Product Reveal -> camera push-in & front claw/branding illumination
    .to(rootGroup.position, { y: 0, duration: 1.1, ease: 'power3.inOut' })
    .to(rootGroup.scale, { x: 1, y: 1, z: 1, duration: 1.1, ease: 'power3.inOut' }, '<')
    .to(
      rootGroup.rotation,
      { x: 0.04, y: -0.04, z: 0.01, duration: 1.15, ease: 'power3.inOut' },
      '<'
    )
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
    .to(
      sharedLightingRig,
      {
        keyScale: 1.0,
        fillScale: 1.0,
        ambientScale: 1.0,
        duration: 1.0,
        ease: 'power2.out',
      },
      '<'
    )
    // Scene D: Hero Presentation -> settle into three-quarter hero composition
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
    )
    .to(
      sharedLightingRig,
      {
        rimScale: 1.0,
        greenEnergyPulse: 0.0,
        duration: 0.9,
        ease: 'power2.out',
      },
      '<'
    );

  return tl;
}

/**
 * Exploded / Assembly Cinematography using real CanRigHandles and stored
 * initialTransforms, restoring the exact assembled state on completion.
 */
export function playAssemblyShowcaseTimeline(
  handles: CanRigHandles,
  rootGroup: THREE.Group,
  cameraGoal: CameraGoalState,
  viewportWidth: number,
  viewportHeight: number,
  reducedMotion: boolean,
  onComplete: () => void
): gsap.core.Timeline {
  const tl = gsap.timeline({ onComplete });
  const heroGoal = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);

  if (reducedMotion) {
    return tl;
  }

  const topRimInit = handles.initialTransforms['Can_TopRim'];
  const pullTabInit = handles.initialTransforms['Can_PullTab'];
  const clawInit = handles.initialTransforms['Can_ClawEmblem'];

  // 1. Move camera closer & orient for 3/4 assembly inspection
  tl.to(cameraGoal, {
    x: heroGoal.x * 0.85,
    y: 0.065,
    z: heroGoal.z * 0.92,
    lookX: heroGoal.lookX,
    lookY: 0.015,
    duration: 0.7,
    ease: 'power3.inOut',
  }).to(
    rootGroup.rotation,
    { x: 0.06, y: -0.35, z: 0.0, duration: 0.7, ease: 'power3.inOut' },
    '<'
  );

  // 2. Separate components along controlled axes without intersecting
  if (handles.canTopRim && topRimInit) {
    tl.to(
      handles.canTopRim.position,
      { y: topRimInit.position[1] + 0.032, duration: 0.85, ease: 'power3.out' },
      '<'
    );
  }
  if (handles.canPullTab && pullTabInit) {
    tl.to(
      handles.canPullTab.position,
      { y: pullTabInit.position[1] + 0.052, duration: 0.85, ease: 'power3.out' },
      '<'
    ).to(
      handles.canPullTab.rotation,
      { x: pullTabInit.rotation[0] - 0.18, duration: 0.85, ease: 'power3.out' },
      '<'
    );
  }
  if (handles.canClawEmblem && clawInit) {
    tl.to(
      handles.canClawEmblem.position,
      { z: clawInit.position[2] + 0.022, duration: 0.85, ease: 'power3.out' },
      '<'
    );
  }

  // 3. Subtle inspection orbit & rim boost
  tl.to(
    sharedLightingRig,
    { rimScale: 1.35, greenEnergyPulse: 0.45, duration: 0.8, ease: 'sine.inOut' },
    '<'
  ).to(rootGroup.rotation, {
    y: 0.25,
    duration: 1.4,
    ease: 'sine.inOut',
  });

  // 4. Reassemble cleanly back to exact stored initialTransforms
  if (handles.canTopRim && topRimInit) {
    tl.to(handles.canTopRim.position, {
      x: topRimInit.position[0],
      y: topRimInit.position[1],
      z: topRimInit.position[2],
      duration: 0.75,
      ease: 'power3.inOut',
    });
  }
  if (handles.canPullTab && pullTabInit) {
    tl.to(
      handles.canPullTab.position,
      {
        x: pullTabInit.position[0],
        y: pullTabInit.position[1],
        z: pullTabInit.position[2],
        duration: 0.75,
        ease: 'power3.inOut',
      },
      '<'
    ).to(
      handles.canPullTab.rotation,
      {
        x: pullTabInit.rotation[0],
        y: pullTabInit.rotation[1],
        z: pullTabInit.rotation[2],
        duration: 0.75,
        ease: 'power3.inOut',
      },
      '<'
    );
  }
  if (handles.canClawEmblem && clawInit) {
    tl.to(
      handles.canClawEmblem.position,
      {
        x: clawInit.position[0],
        y: clawInit.position[1],
        z: clawInit.position[2],
        duration: 0.75,
        ease: 'power3.inOut',
      },
      '<'
    );
  }

  tl.to(
    cameraGoal,
    {
      x: heroGoal.x,
      y: heroGoal.y,
      z: heroGoal.z,
      lookX: heroGoal.lookX,
      lookY: heroGoal.lookY,
      duration: 0.8,
      ease: 'power3.inOut',
    },
    '<'
  )
    .to(
      rootGroup.rotation,
      { x: 0.05, y: -0.22, z: 0.02, duration: 0.8, ease: 'power3.inOut' },
      '<'
    )
    .to(
      sharedLightingRig,
      { rimScale: 1.0, greenEnergyPulse: 0.0, duration: 0.7, ease: 'power2.out' },
      '<'
    );

  return tl;
}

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

  tl.to(pullTab.rotation, { x: -0.28, duration: 0.24, ease: 'power2.out' })
    .to(pullTab.rotation, { x: -0.23, duration: 0.3, ease: 'sine.inOut' })
    .to(pullTab.rotation, { x: 0, duration: 0.42, ease: 'power2.inOut' });
  return tl;
}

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
      duration: 0.2,
      ease: 'power2.in',
    });
    return tl;
  }

  tl.to(targets.rootGroup.position, {
    y: -0.05,
    duration: 0.32,
    ease: 'power2.in',
  })
    .to(
      targets.rootGroup.rotation,
      {
        y: targets.rootGroup.rotation.y + Math.PI * 0.5,
        duration: 0.35,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      targets.rootGroup.scale,
      {
        x: 0.86,
        y: 0.86,
        z: 0.86,
        duration: 0.32,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      sharedLightingRig,
      { rimScale: 1.4, duration: 0.32, ease: 'power2.in' },
      '<'
    );

  return tl;
}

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

  targets.rootGroup.position.set(0, 0.07, 0);
  targets.rootGroup.rotation.set(rx, ry - Math.PI * 0.6, rz);
  targets.rootGroup.scale.set(0.86, 0.86, 0.86);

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
    )
    .to(
      sharedLightingRig,
      { rimScale: 1.0, duration: motion.enterDuration * 0.8, ease: 'power2.out' },
      '<'
    );

  return tl;
}

/**
 * 6-Chapter Scroll-Driven Storytelling Choreography.
 * Gives each chapter its own camera angle, macro detail pass, and lighting profile.
 */
export function createScrollStoryTrigger(
  triggerElement: HTMLElement,
  rootGroup: THREE.Group,
  cameraGoal: CameraGoalState,
  viewportWidth: number,
  viewportHeight: number,
  canUpdateCamera: () => boolean,
  onChapterChange: (chapter: number) => void
): ScrollTrigger {
  const front = getCameraPresetGoal('front', viewportWidth, viewportHeight);
  const macro = getCameraPresetGoal('macro', viewportWidth, viewportHeight);
  const side = getCameraPresetGoal('side', viewportWidth, viewportHeight);
  const hero = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
  const isMobile = viewportWidth < 640;

  let lastChapter = -1;

  return ScrollTrigger.create({
    trigger: triggerElement,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.85,
    onUpdate: (self) => {
      const p = self.progress;
      const chapter = Math.min(5, Math.floor(p * 6));
      if (chapter !== lastChapter) {
        lastChapter = chapter;
        onChapterChange(chapter);
      }

      if (!canUpdateCamera()) return;

      if (p < 0.16) {
        // Chapter 1: Showcase — dramatic push-in
        const t = p / 0.16;
        cameraGoal.x = gsap.utils.interpolate(hero.x, front.x, t);
        cameraGoal.y = gsap.utils.interpolate(hero.y, front.y, t);
        cameraGoal.z = gsap.utils.interpolate(hero.z, front.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(hero.lookX, front.lookX, t);
        cameraGoal.lookY = 0;
        rootGroup.rotation.y = gsap.utils.interpolate(-0.22, -0.05, t);
        sharedLightingRig.rimScale = gsap.utils.interpolate(1.0, 1.15, t);
      } else if (p < 0.32) {
        // Chapter 2: Craft — approach claw emblem & upper rim
        const t = (p - 0.16) / 0.16;
        cameraGoal.x = gsap.utils.interpolate(front.x, macro.x, t);
        cameraGoal.y = gsap.utils.interpolate(front.y, macro.y, t);
        cameraGoal.z = gsap.utils.interpolate(front.z, isMobile ? macro.z * 1.12 : macro.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(front.lookX, macro.lookX, t);
        cameraGoal.lookY = gsap.utils.interpolate(0, macro.lookY, t);
        rootGroup.rotation.y = gsap.utils.interpolate(-0.05, 0.04, t);
      } else if (p < 0.48) {
        // Chapter 3: Tactile Finish — side macro pass across shoulder & condensation
        const t = (p - 0.32) / 0.16;
        cameraGoal.x = gsap.utils.interpolate(macro.x, side.x, t);
        cameraGoal.y = gsap.utils.interpolate(macro.y, side.y, t);
        cameraGoal.z = gsap.utils.interpolate(macro.z, side.z, t);
        cameraGoal.lookX = gsap.utils.interpolate(macro.lookX, side.lookX, t);
        cameraGoal.lookY = gsap.utils.interpolate(macro.lookY, 0, t);
        sharedLightingRig.rimScale = gsap.utils.interpolate(1.15, 1.35, t);
      } else if (p < 0.68) {
        // Chapter 4: 360° Architecture — full controlled 360° product rotation
        const t = (p - 0.48) / 0.2;
        cameraGoal.x = gsap.utils.interpolate(side.x, front.x, t);
        cameraGoal.y = gsap.utils.interpolate(side.y, front.y + 0.02, t);
        cameraGoal.z = gsap.utils.interpolate(side.z, front.z, t);
        rootGroup.rotation.y = t * Math.PI * 2.0;
      } else if (p < 0.84) {
        // Chapter 5: Five Editions — product-centered presentation
        const t = (p - 0.68) / 0.16;
        cameraGoal.x = gsap.utils.interpolate(front.x, hero.x * 0.75, t);
        cameraGoal.y = gsap.utils.interpolate(front.y + 0.02, hero.y, t);
        cameraGoal.z = gsap.utils.interpolate(front.z, front.z * 0.96, t);
        rootGroup.rotation.y = gsap.utils.interpolate(0.0, -0.18, t);
        sharedLightingRig.rimScale = gsap.utils.interpolate(1.35, 1.1, t);
      } else {
        // Chapter 6: Interactive Explorer — settle into hero composition
        const t = (p - 0.84) / 0.16;
        cameraGoal.x = gsap.utils.interpolate(hero.x * 0.75, hero.x, t);
        cameraGoal.y = hero.y;
        cameraGoal.z = gsap.utils.interpolate(front.z * 0.96, hero.z, t);
        cameraGoal.lookX = hero.lookX;
        cameraGoal.lookY = 0;
        rootGroup.rotation.y = gsap.utils.interpolate(-0.18, -0.22, t);
        sharedLightingRig.rimScale = gsap.utils.interpolate(1.1, 1.0, t);
      }
    },
  });
}
