import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type * as THREE from 'three';
import type { CanRigHandles } from '@/scene/models/ProductAssembly';
import {
  getCameraPresetGoal,
  sharedLightingRig,
  type CameraGoalState,
} from './productTimelines';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function restoreAssembledTransforms(handles: CanRigHandles): void {
  const map: Array<[THREE.Object3D | null, string]> = [
    [handles.canBody, 'Can_Body'],
    [handles.canTopRim, 'Can_TopRim'],
    [handles.canPullTab, 'Can_PullTab'],
    [handles.canCondensation, 'Can_Condensation'],
    [handles.canClawEmblem, 'Can_ClawEmblem'],
  ];

  for (const [obj, name] of map) {
    const init = handles.initialTransforms[name];
    if (!obj || !init) continue;
    obj.position.set(init.position[0], init.position[1], init.position[2]);
    obj.rotation.set(init.rotation[0], init.rotation[1], init.rotation[2]);
    obj.scale.set(1, 1, 1);
  }
}

/**
 * Applies balanced, in-frame mechanical separation across all 5 components.
 * When explosionFactor = 0, every component sits at its exact initialTransform
 * so Can_ClawEmblem remains flush against Can_Body.
 */
export function applyExplodedTransforms(
  handles: CanRigHandles,
  explosionFactor: number,
  isMobile: boolean,
  reducedMotion: boolean
): void {
  const scale = reducedMotion ? 0.35 : isMobile ? 0.72 : 1.0;
  const e = Math.max(0, Math.min(1, explosionFactor)) * scale;

  const bodyInit = handles.initialTransforms['Can_Body'];
  const topRimInit = handles.initialTransforms['Can_TopRim'];
  const pullTabInit = handles.initialTransforms['Can_PullTab'];
  const condInit = handles.initialTransforms['Can_Condensation'];
  const clawInit = handles.initialTransforms['Can_ClawEmblem'];

  if (handles.canBody && bodyInit) {
    handles.canBody.position.set(
      bodyInit.position[0],
      bodyInit.position[1] - 0.01 * e,
      bodyInit.position[2]
    );
    handles.canBody.rotation.set(
      bodyInit.rotation[0],
      bodyInit.rotation[1],
      bodyInit.rotation[2]
    );
  }

  if (handles.canTopRim && topRimInit) {
    handles.canTopRim.position.set(
      topRimInit.position[0],
      topRimInit.position[1] + 0.036 * e,
      topRimInit.position[2]
    );
    handles.canTopRim.rotation.set(
      topRimInit.rotation[0],
      topRimInit.rotation[1] + 0.2 * e,
      topRimInit.rotation[2]
    );
  }

  if (handles.canPullTab && pullTabInit) {
    handles.canPullTab.position.set(
      pullTabInit.position[0],
      pullTabInit.position[1] + 0.062 * e,
      pullTabInit.position[2] - 0.008 * e
    );
    handles.canPullTab.rotation.set(
      pullTabInit.rotation[0] - 0.28 * e,
      pullTabInit.rotation[1] + 0.14 * e,
      pullTabInit.rotation[2]
    );
  }

  if (handles.canClawEmblem && clawInit) {
    handles.canClawEmblem.position.set(
      clawInit.position[0],
      clawInit.position[1] + 0.004 * e,
      clawInit.position[2] + 0.026 * e
    );
  }

  if (handles.canCondensation && condInit) {
    handles.canCondensation.position.set(
      condInit.position[0],
      condInit.position[1] - 0.01 * e,
      condInit.position[2]
    );
    handles.canCondensation.scale.set(1, 1, 1);
  }
}

export function createFiveEditionExplodedTrigger(
  triggerElement: HTMLElement,
  handles: CanRigHandles,
  rootGroup: THREE.Group,
  cameraGoal: CameraGoalState,
  viewportWidth: number,
  viewportHeight: number,
  editionCount: number,
  reducedMotion: boolean,
  canDriveScene: () => boolean,
  onEditionChange: (editionIndex: number) => void,
  onActiveChange: (active: boolean) => void
): ScrollTrigger {
  const isMobile = viewportWidth < 640;
  const heroGoal = getCameraPresetGoal('three-quarter', viewportWidth, viewportHeight);
  let lastEdition = -1;

  return ScrollTrigger.create({
    trigger: triggerElement,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.75,
    onEnter: () => onActiveChange(true),
    onEnterBack: () => onActiveChange(true),
    onLeave: () => {
      restoreAssembledTransforms(handles);
      sharedLightingRig.rimScale = 1.0;
      onActiveChange(false);
    },
    onLeaveBack: () => {
      restoreAssembledTransforms(handles);
      sharedLightingRig.rimScale = 1.0;
      onActiveChange(false);
    },
    onUpdate: (self) => {
      if (!canDriveScene()) return;

      const p = Math.min(0.9999, Math.max(0, self.progress));
      const scaled = p * editionCount;
      const editionIndex = Math.min(editionCount - 1, Math.floor(scaled));
      const localT = scaled - editionIndex;

      if (editionIndex !== lastEdition) {
        lastEdition = editionIndex;
        onEditionChange(editionIndex);
      }

      let e = 0;
      let orbitY = -0.24;
      let camZScale = 1.0;
      let camYOffset = 0.01;
      let rimBoost = 1.0;

      if (localT < 0.14) {
        // Stage A — Product Reveal (assembled, claw flush on body)
        e = 0;
        orbitY = -0.22;
        camZScale = 1.0;
      } else if (localT < 0.34) {
        // Stage B — Progressive Separation
        const t = (localT - 0.14) / 0.2;
        e = gsap.parseEase('power2.out')(t);
        orbitY = gsap.utils.interpolate(-0.22, -0.45, t);
        camZScale = gsap.utils.interpolate(1.0, 1.28, t);
        camYOffset = gsap.utils.interpolate(0.01, 0.04, t);
        rimBoost = gsap.utils.interpolate(1.0, 1.3, t);
      } else if (localT < 0.58) {
        // Stage C — Fully Exploded Hold (all parts visible inside viewport)
        e = 1.0;
        orbitY = -0.45;
        camZScale = 1.28;
        camYOffset = 0.04;
        rimBoost = 1.35;
      } else if (localT < 0.78) {
        // Stage D — Cinematic Showcase Orbit
        const t = (localT - 0.58) / 0.2;
        e = 1.0;
        orbitY = reducedMotion ? -0.35 : gsap.utils.interpolate(-0.45, 0.28, t);
        camZScale = 1.28;
        camYOffset = 0.04;
        rimBoost = 1.3;
      } else {
        // Stage E — Exact Reassembly
        const t = (localT - 0.78) / 0.22;
        e = 1.0 - gsap.parseEase('power3.inOut')(t);
        orbitY = gsap.utils.interpolate(reducedMotion ? -0.35 : 0.28, -0.22, t);
        camZScale = gsap.utils.interpolate(1.28, 1.0, t);
        camYOffset = gsap.utils.interpolate(0.04, 0.01, t);
        rimBoost = gsap.utils.interpolate(1.3, 1.0, t);
      }

      applyExplodedTransforms(handles, e, isMobile, reducedMotion);

      rootGroup.rotation.y = orbitY;
      rootGroup.rotation.x = 0.04;
      cameraGoal.x = heroGoal.x * (isMobile ? 0.55 : 0.85);
      cameraGoal.y = heroGoal.y + camYOffset;
      cameraGoal.z = heroGoal.z * camZScale;
      cameraGoal.lookX = heroGoal.lookX;
      cameraGoal.lookY = 0.012 * e;
      sharedLightingRig.rimScale = rimBoost;
    },
  });
}
