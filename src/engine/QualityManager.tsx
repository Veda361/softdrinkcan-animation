'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useExperienceStore } from '@/state/experienceStore';

/**
 * Monitors frame time and steps down rendering quality on low-power devices
 * to maintain smooth interaction.
 */
export function QualityManager() {
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const setQualityTier = useExperienceStore((s) => s.setQualityTier);
  const slowFrames = useRef(0);

  useFrame((_, delta) => {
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
