'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { QualityManager } from './QualityManager';
import { StageDirector } from './StageDirector';
import { useExperienceStore } from '@/state/experienceStore';

export function ExperienceCanvas() {
  const [contextLost, setContextLost] = useState(false);
  const qualityTier = useExperienceStore((s) => s.qualityTier);

  if (contextLost) {
    return (
      <div className="webgl-fallback" role="status">
        <p>WebGL rendering context was interrupted. Reload to restore the 3D stage.</p>
      </div>
    );
  }

  const dpr: [number, number] =
    qualityTier === 'high' ? [1, 2] : qualityTier === 'medium' ? [1, 1.5] : [1, 1];

  return (
    <Canvas
      shadows={qualityTier !== 'low'}
      dpr={dpr}
      camera={{ fov: 35, near: 0.02, far: 25, position: [0, 0.015, 0.35] }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          setContextLost(true);
        });
      }}
    >
      <QualityManager />
      <CameraRig />
      <StageDirector />
    </Canvas>
  );
}

