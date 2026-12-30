'use client';

import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useExperienceStore } from '@/state/experienceStore';

const TARGET_ORIGIN = new THREE.Vector3(0, 0, 0);

/**
 * Computes responsive camera distance so the 500ml hero can remains framed
 * across mobile portrait, tablet, and desktop ultrawide viewports.
 */
export function CameraRig() {
  const { size } = useThree();
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  useFrame((state, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    const baseDistance = aspect < 0.85 ? 0.54 : aspect < 1.2 ? 0.44 : 0.36;

    const parallaxX = reducedMotion ? 0 : state.pointer.x * 0.025;
    const parallaxY = reducedMotion ? 0 : state.pointer.y * 0.018;

    const targetX = parallaxX;
    const targetY = 0.02 + parallaxY;

    const smoothing = 1 - Math.exp(-delta * 5);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      smoothing
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      smoothing
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseDistance,
      smoothing
    );
    state.camera.lookAt(TARGET_ORIGIN);
  });

  return null;
}
