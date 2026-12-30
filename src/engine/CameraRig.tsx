'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { getComponentSpec } from '@/config/components';
import { getHotspotById } from '@/config/hotspots';
import { useExperienceStore } from '@/state/experienceStore';
import {
  getCameraPresetGoal,
  playCameraPresetTimeline,
  type CameraGoalState,
} from '@/timelines/productTimelines';

export const sharedCameraGoal: CameraGoalState = {
  x: 0.14,
  y: 0.045,
  z: 0.31,
  lookX: -0.042,
  lookY: 0,
};

/** Mutable zoom multiplier [0.58..1.55] updated by wheel/pinch without React re-renders. */
export const sharedZoomState = {
  factor: 1.0,
};

export function CameraRig() {
  const { size, scene } = useThree();
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const cameraPreset = useExperienceStore((s) => s.cameraPreset);
  const activeHotspotId = useExperienceStore((s) => s.activeHotspotId);
  const selectedComponentName = useExperienceStore((s) => s.selectedComponentName);
  const openingPlayed = useExperienceStore((s) => s.openingPlayed);

  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);
  const savedGoalRef = useRef<CameraGoalState | null>(null);
  const scratchBox = useRef(new THREE.Box3());
  const scratchCenter = useRef(new THREE.Vector3());

  // 1. Camera preset & hotspot transitions
  useEffect(() => {
    if (!openingPlayed || selectedComponentName) return;
    activeTweenRef.current?.kill();

    const hotspot = getHotspotById(activeHotspotId);
    const target: CameraGoalState = hotspot
      ? {
          x: hotspot.cameraPosition[0],
          y: hotspot.cameraPosition[1],
          z: hotspot.cameraPosition[2],
          lookX: hotspot.cameraTarget[0],
          lookY: hotspot.cameraTarget[1],
        }
      : getCameraPresetGoal(cameraPreset, size.width, size.height);

    sharedZoomState.factor = 1.0;
    activeTweenRef.current = playCameraPresetTimeline(
      sharedCameraGoal,
      target,
      reducedMotion
    );
    return () => {
      activeTweenRef.current?.kill();
    };
  }, [
    cameraPreset,
    activeHotspotId,
    selectedComponentName,
    size.width,
    size.height,
    reducedMotion,
    openingPlayed,
  ]);

  // 2. World-space component-focused camera choreography
  useEffect(() => {
    if (!openingPlayed) return;

    if (selectedComponentName) {
      const spec = getComponentSpec(selectedComponentName);
      const targetObj = scene.getObjectByName(selectedComponentName);
      if (!spec || !targetObj) return;

      // Save pre-inspection camera goal so exiting restores composition without resetting transforms
      if (!savedGoalRef.current) {
        savedGoalRef.current = { ...sharedCameraGoal };
      }

      scratchBox.current.setFromObject(targetObj);
      scratchBox.current.getCenter(scratchCenter.current);
      const c = scratchCenter.current;

      sharedZoomState.factor = 1.0;
      activeTweenRef.current?.kill();
      activeTweenRef.current = playCameraPresetTimeline(
        sharedCameraGoal,
        {
          x: c.x + spec.focusOffset[0],
          y: c.y + spec.focusOffset[1],
          z: c.z + spec.focusOffset[2],
          lookX: c.x,
          lookY: c.y,
        },
        reducedMotion
      );
    } else if (savedGoalRef.current) {
      const restore = savedGoalRef.current;
      savedGoalRef.current = null;
      activeTweenRef.current?.kill();
      activeTweenRef.current = playCameraPresetTimeline(
        sharedCameraGoal,
        restore,
        reducedMotion
      );
    }
  }, [selectedComponentName, openingPlayed, scene, reducedMotion]);

  useFrame((state, delta) => {
    const isMacro =
      cameraPreset === 'macro' ||
      activeHotspotId !== null ||
      selectedComponentName !== null;
    const parallaxScale = isMacro ? 0.005 : 0.015;
    const parallaxX = reducedMotion ? 0 : state.pointer.x * parallaxScale;
    const parallaxY = reducedMotion ? 0 : state.pointer.y * (parallaxScale * 0.75);

    const zf = sharedZoomState.factor;
    const dx = sharedCameraGoal.x - sharedCameraGoal.lookX;
    const dy = sharedCameraGoal.y - sharedCameraGoal.lookY;
    const dz = sharedCameraGoal.z;

    const goalX = sharedCameraGoal.lookX + dx * zf + parallaxX;
    const goalY = sharedCameraGoal.lookY + dy * zf + parallaxY;
    const goalZ = dz * zf;

    const smoothing = 1 - Math.exp(-delta * 7);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      goalX,
      smoothing
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      goalY,
      smoothing
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      goalZ,
      smoothing
    );

    lookTarget.current.x = THREE.MathUtils.lerp(
      lookTarget.current.x,
      sharedCameraGoal.lookX,
      smoothing
    );
    lookTarget.current.y = THREE.MathUtils.lerp(
      lookTarget.current.y,
      sharedCameraGoal.lookY,
      smoothing
    );
    state.camera.lookAt(lookTarget.current);
  });

  return null;
}
