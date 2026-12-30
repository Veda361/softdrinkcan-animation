import gsap from 'gsap';
import type * as THREE from 'three';
import type { FlavourMotion } from '@/config/flavours/schema';

export interface ProductTimelineTargets {
  rootGroup: THREE.Group;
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
      duration: 0.25,
      ease: 'power2.in',
    });
    return tl;
  }

  tl.to(targets.rootGroup.position, {
    y: -0.08,
    duration: 0.38,
    ease: 'power2.in',
  })
    .to(
      targets.rootGroup.rotation,
      {
        y: targets.rootGroup.rotation.y + Math.PI * 0.65,
        duration: 0.42,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      targets.rootGroup.scale,
      {
        x: 0.82,
        y: 0.82,
        z: 0.82,
        duration: 0.38,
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
      { x: 1, y: 1, z: 1, duration: 0.3, ease: 'power2.out' }
    );
    return tl;
  }

  targets.rootGroup.position.set(0, 0.1, 0);
  targets.rootGroup.rotation.set(rx, ry - Math.PI * 0.75, rz);
  targets.rootGroup.scale.set(0.82, 0.82, 0.82);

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

