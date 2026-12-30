'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperienceStore } from '@/state/experienceStore';

/**
 * Responsive camera staging supporting desktop, laptop, tablet, and mobile
 * viewports across four product presentation presets:
 * front, three-quarter, side, and macro.
 */
export function CameraRig() {
  const { size } = useThree();
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const cameraPreset = useExperienceStore((s) => s.cameraPreset);
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const w = size.width;
    const aspect = w / Math.max(size.height, 1);

    // Responsive distance across mobile, tablet, laptop, desktop
    const baseDist =
      w < 640 ? 0.52 : w < 1024 ? 0.43 : w < 1440 ? 0.36 : 0.33;

    const editorialOffsetX = aspect >= 1.2 && cameraPreset !== 'macro' ? -0.042 : 0;

    let goalX = editorialOffsetX;
    let goalY = 0.015;
    let goalZ = baseDist;
    let lookY = 0.0;

    if (cameraPreset === 'three-quarter') {
      goalX = editorialOffsetX + baseDist * 0.42;
      goalY = 0.045;
      goalZ = baseDist * 0.88;
    } else if (cameraPreset === 'side') {
      goalX = baseDist * 0.92;
      goalY = 0.02;
      goalZ = baseDist * 0.22;
    } else if (cameraPreset === 'macro') {
      goalX = 0.032;
      goalY = 0.042;
      goalZ = 0.165;
      lookY = 0.028;
    }

    const parallaxX = reducedMotion ? 0 : state.pointer.x * (cameraPreset === 'macro' ? 0.008 : 0.02);
    const parallaxY = reducedMotion ? 0 : state.pointer.y * (cameraPreset === 'macro' ? 0.006 : 0.014);

    const smoothing = 1 - Math.exp(-delta * 5.5);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, goalX + parallaxX, smoothing);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, goalY + parallaxY, smoothing);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, goalZ, smoothing);

    lookTarget.current.x = THREE.MathUtils.lerp(lookTarget.current.x, editorialOffsetX, smoothing);
    lookTarget.current.y = THREE.MathUtils.lerp(lookTarget.current.y, lookY, smoothing);
    state.camera.lookAt(lookTarget.current);
  });

  return null;
}
