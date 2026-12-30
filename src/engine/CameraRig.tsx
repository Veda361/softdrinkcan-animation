'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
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

export function CameraRig() {
  const { size } = useThree();
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const cameraPreset = useExperienceStore((s) => s.cameraPreset);
  const activeHotspotId = useExperienceStore((s) => s.activeHotspotId);
  const openingPlayed = useExperienceStore((s) => s.openingPlayed);
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!openingPlayed) return;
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

    activeTweenRef.current = playCameraPresetTimeline(
      sharedCameraGoal,
      target,
      reducedMotion
    );
    return () => {
      activeTweenRef.current?.kill();
    };
  }, [cameraPreset, activeHotspotId, size.width, size.height, reducedMotion, openingPlayed]);

  useFrame((state, delta) => {
    const isMacro = cameraPreset === 'macro' || activeHotspotId !== null;
    const parallaxScale = isMacro ? 0.006 : 0.016;
    const parallaxX = reducedMotion ? 0 : state.pointer.x * parallaxScale;
    const parallaxY = reducedMotion ? 0 : state.pointer.y * (parallaxScale * 0.75);

    const smoothing = 1 - Math.exp(-delta * 7);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      sharedCameraGoal.x + parallaxX,
      smoothing
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      sharedCameraGoal.y + parallaxY,
      smoothing
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      sharedCameraGoal.z,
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
