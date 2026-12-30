'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { FLAVOURS, getFlavourById } from '@/config/flavours';
import { useExperienceStore } from '@/state/experienceStore';
import { ProductAssembly, type CanRigHandles } from '@/scene/models/ProductAssembly';
import { EnvironmentScene } from '@/scene/environments/EnvironmentScene';
import { preloadAllFlavourTextures } from '@/scene/materials/canMaterials';
import { sharedCameraGoal, sharedZoomState } from '@/engine/CameraRig';
import { emitSoundCue } from '@/engine/soundHooks';
import { createFiveEditionExplodedTrigger } from '@/timelines/explodedProductTimelines';
import {
  playFlavourEnterTimeline,
  playFlavourExitTimeline,
  playOpeningSequenceTimeline,
} from '@/timelines/productTimelines';

export function StageDirector() {
  const { size, gl } = useThree();
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const transitionPhase = useExperienceStore((s) => s.transitionPhase);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const assetStatus = useExperienceStore((s) => s.assetStatus);
  const openingPlayed = useExperienceStore((s) => s.openingPlayed);

  const commitPendingFlavour = useExperienceStore((s) => s.commitPendingFlavour);
  const setTransitionPhase = useExperienceStore((s) => s.setTransitionPhase);
  const setOpeningPlayed = useExperienceStore((s) => s.setOpeningPlayed);
  const setActiveChapter = useExperienceStore((s) => s.setActiveChapter);

  const flavour = getFlavourById(activeFlavourId);
  const productRootRef = useRef<THREE.Group>(null);
  const rigHandlesRef = useRef<CanRigHandles | null>(null);
  const [rigReady, setRigReady] = useState(false);

  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const explodedScrollActiveRef = useRef(false);

  const dragRef = useRef({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    velocityY: 0,
    velocityX: 0,
  });

  const handleRigReady = useCallback((handles: CanRigHandles) => {
    rigHandlesRef.current = handles;
    setRigReady(true);
  }, []);

  // 1. 4-Scene Cinematic Opening Reveal
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || assetStatus !== 'ready' || openingPlayed) return;

    emitSoundCue('reveal-impact');
    activeTimelineRef.current?.kill();
    activeTimelineRef.current = playOpeningSequenceTimeline(
      group,
      sharedCameraGoal,
      size.width,
      size.height,
      reducedMotion,
      () => {
        setOpeningPlayed(true);
      }
    );
  }, [assetStatus, openingPlayed, size.width, size.height, reducedMotion, setOpeningPlayed]);

  // 2. Flavour exit -> swap -> enter choreography (for manual pill clicks)
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || !openingPlayed) return;

    if (transitionPhase === 'exiting') {
      emitSoundCue('flavour-switch');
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
    openingPlayed,
    transitionPhase,
    flavour.motion,
    reducedMotion,
    commitPendingFlavour,
    setTransitionPhase,
  ]);

  // 3. 360° Pointer Drag (Mouse & Touch)
  useEffect(() => {
    const dom = gl.domElement;
    dom.style.touchAction = 'pan-y';

    const onPointerDown = (e: PointerEvent) => {
      if (!openingPlayed || transitionPhase !== 'idle') return;
      dragRef.current.isDragging = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.velocityY = 0;
      dragRef.current.velocityX = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.isDragging) return;
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;

      dragRef.current.velocityY = dx * 0.0085;
      dragRef.current.velocityX = dy * 0.004;

      const group = productRootRef.current;
      if (group) {
        group.rotation.y += dragRef.current.velocityY;
        group.rotation.x = THREE.MathUtils.clamp(
          group.rotation.x + dragRef.current.velocityX,
          -0.22,
          0.22
        );
      }
    };

    const onPointerUp = () => {
      dragRef.current.isDragging = false;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [gl.domElement, openingPlayed, transitionPhase]);

  // 4. Single Authoritative 5-Edition Scroll-Driven Exploded Showcase
  useEffect(() => {
    const group = productRootRef.current;
    const handles = rigHandlesRef.current;
    if (!group || !handles || !rigReady || !openingPlayed || typeof document === 'undefined') {
      return;
    }

    preloadAllFlavourTextures(FLAVOURS);
    sharedZoomState.factor = 1.0;

    const explodedEl = document.getElementById('exploded-showcase-track');
    if (!explodedEl) return;

    const st = createFiveEditionExplodedTrigger(
      explodedEl,
      handles,
      group,
      sharedCameraGoal,
      size.width,
      size.height,
      FLAVOURS.length,
      reducedMotion,
      () => !dragRef.current.isDragging,
      (editionIdx) => {
        setActiveChapter(editionIdx);
        const targetFlavour = FLAVOURS[editionIdx];
        if (!targetFlavour) return;
        const s = useExperienceStore.getState();
        if (s.activeFlavourId !== targetFlavour.id) {
          useExperienceStore.setState({
            activeFlavourId: targetFlavour.id,
            pendingFlavourId: null,
            transitionPhase: 'idle',
          });
          emitSoundCue('flavour-switch');
        }
      },
      (active) => {
        explodedScrollActiveRef.current = active;
      }
    );

    return () => {
      st.kill();
    };
  }, [rigReady, openingPlayed, reducedMotion, size.width, size.height, setActiveChapter]);

  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
    };
  }, []);

  // Inertial damping & subtle idle float when not actively scrolling exploded view
  useFrame((state, delta) => {
    const group = productRootRef.current;
    if (!group || !openingPlayed || transitionPhase !== 'idle') {
      return;
    }

    if (!dragRef.current.isDragging && !explodedScrollActiveRef.current) {
      if (Math.abs(dragRef.current.velocityY) > 0.0001) {
        group.rotation.y += dragRef.current.velocityY;
        dragRef.current.velocityY *= Math.exp(-delta * 6.0);
      } else if (!reducedMotion) {
        group.rotation.y += delta * 0.04;
      }

      if (Math.abs(dragRef.current.velocityX) > 0.0001) {
        group.rotation.x = THREE.MathUtils.clamp(
          group.rotation.x + dragRef.current.velocityX,
          -0.22,
          0.22
        );
        dragRef.current.velocityX *= Math.exp(-delta * 6.0);
      }
    }

    if (!reducedMotion && !explodedScrollActiveRef.current) {
      const elapsed = state.clock.getElapsedTime();
      group.position.y = Math.sin(elapsed * 1.4) * flavour.motion.idleFloatY * 0.18;
    }
  });

  return (
    <>
      <EnvironmentScene environment={flavour.environment} />

      <group ref={productRootRef}>
        <Suspense fallback={null}>
          <ProductAssembly flavour={flavour} onRigReady={handleRigReady} />
        </Suspense>
      </group>
    </>
  );
}
