'use client';

import { Suspense, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import type * as THREE from 'three';
import { getFlavourById } from '@/config/flavours';
import { useExperienceStore } from '@/state/experienceStore';
import { ProductAssembly } from '@/scene/models/ProductAssembly';
import { EnvironmentScene } from '@/scene/environments/EnvironmentScene';
import {
  playFlavourEnterTimeline,
  playFlavourExitTimeline,
} from '@/timelines/productTimelines';

export function StageDirector() {
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const transitionPhase = useExperienceStore((s) => s.transitionPhase);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const commitPendingFlavour = useExperienceStore((s) => s.commitPendingFlavour);
  const setTransitionPhase = useExperienceStore((s) => s.setTransitionPhase);

  const flavour = getFlavourById(activeFlavourId);
  const productRootRef = useRef<THREE.Group>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // Handle exit -> swap -> enter GSAP choreography
  useEffect(() => {
    const group = productRootRef.current;
    if (!group) return;

    if (transitionPhase === 'exiting') {
      activeTimelineRef.current?.kill();
      activeTimelineRef.current = playFlavourExitTimeline(
        { rootGroup: group },
        reducedMotion,
        () => {
          commitPendingFlavour();
        }
      );
    } else if (transitionPhase === 'entering') {
      activeTimelineRef.current?.kill();
      activeTimelineRef.current = playFlavourEnterTimeline(
        { rootGroup: group },
        flavour.motion,
        reducedMotion,
        () => {
          setTransitionPhase('idle');
        }
      );
    }
  }, [
    transitionPhase,
    flavour.motion,
    reducedMotion,
    commitPendingFlavour,
    setTransitionPhase,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
    };
  }, []);

  // Subtle idle float & rotation when not mid-transition
  useFrame((state, delta) => {
    const group = productRootRef.current;
    if (!group || reducedMotion || transitionPhase !== 'idle') return;

    const elapsed = state.clock.getElapsedTime();
    group.position.y = Math.sin(elapsed * 1.4) * flavour.motion.idleFloatY * 0.2;
    group.rotation.y += delta * flavour.motion.idleRotationSpeed;
  });

  return (
    <>
      <EnvironmentScene environment={flavour.environment} />

      <group ref={productRootRef}>
        <Suspense fallback={null}>
          <ProductAssembly flavour={flavour} />
        </Suspense>
      </group>
    </>
  );
}
