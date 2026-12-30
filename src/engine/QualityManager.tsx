'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useExperienceStore } from '@/state/experienceStore';

/**
 * Monitors frame time and steps down rendering quality on low-power devices,
 * while reporting WebGL draw call, triangle, and texture telemetry.
 */
export function QualityManager() {
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const setQualityTier = useExperienceStore((s) => s.setQualityTier);
  const setRenderStats = useExperienceStore((s) => s.setRenderStats);
  const slowFrames = useRef(0);
  const frameCounter = useRef(0);

  useFrame((state, delta) => {
    frameCounter.current += 1;
    if (frameCounter.current % 30 === 0) {
      const { calls, triangles } = state.gl.info.render;
      const { textures } = state.gl.info.memory;
      setRenderStats({ calls, triangles, textures });
    }

    if (qualityTier === 'low') return;

    if (delta > 0.045) {
      slowFrames.current += 1;
      if (slowFrames.current > 45) {
        slowFrames.current = 0;
        setQualityTier(qualityTier === 'high' ? 'medium' : 'low');
      }
    } else {
      slowFrames.current = Math.max(0, slowFrames.current - 1);
    }
  });

  return null;
}
