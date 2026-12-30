'use client';

import { Suspense, useCallback, useEffect, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { getFlavourById } from '@/config/flavours';
import { getHotspotById } from '@/config/hotspots';
import { useExperienceStore } from '@/state/experienceStore';
import { ProductAssembly, type CanRigHandles } from '@/scene/models/ProductAssembly';
import { EnvironmentScene } from '@/scene/environments/EnvironmentScene';
import { HotspotMarkers } from '@/scene/HotspotMarkers';
import { sharedCameraGoal } from '@/engine/CameraRig';
import {
  createScrollStoryTrigger,
  getCameraPresetGoal,
  playCameraPresetTimeline,
  playFlavourEnterTimeline,
  playFlavourExitTimeline,
  playOpeningSequenceTimeline,
  playPullTabInteractionTimeline,
} from '@/timelines/productTimelines';

export function StageDirector() {
  const { size, gl } = useThree();
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const transitionPhase = useExperienceStore((s) => s.transitionPhase);
  const activeHotspotId = useExperienceStore((s) => s.activeHotspotId);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const assetStatus = useExperienceStore((s) => s.assetStatus);
  const openingPlayed = useExperienceStore((s) => s.openingPlayed);
  const pullTabSignal = useExperienceStore((s) => s.pullTabSignal);
  const resetViewSignal = useExperienceStore((s) => s.resetViewSignal);

  const commitPendingFlavour = useExperienceStore((s) => s.commitPendingFlavour);
  const setTransitionPhase = useExperienceStore((s) => s.setTransitionPhase);
  const setOpeningPlayed = useExperienceStore((s) => s.setOpeningPlayed);
  const setActiveChapter = useExperienceStore((s) => s.setActiveChapter);

  const flavour = getFlavourById(activeFlavourId);
  const productRootRef = useRef<THREE.Group>(null);
  const rigHandlesRef = useRef<CanRigHandles | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const pullTabTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isPullTabBusyRef = useRef(false);

  // Mutable 360° drag & inertia state (never stored in React state)
  const dragRef = useRef({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    velocityY: 0,
    velocityX: 0,
  });

  const handleRigReady = useCallback((handles: CanRigHandles) => {
    rigHandlesRef.current = handles;
  }, []);

  // 1. Cinematic 3-Scene Opening Reveal
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || assetStatus !== 'ready' || openingPlayed) return;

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

  // 2. Flavour exit -> swap -> enter GSAP choreography
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || !openingPlayed) return;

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
    openingPlayed,
    transitionPhase,
    flavour.motion,
    reducedMotion,
    commitPendingFlavour,
    setTransitionPhase,
  ]);

  // 3. Pull-tab interaction
  const triggerPullTabAnimation = useCallback(() => {
    const pullTab = rigHandlesRef.current?.canPullTab;
    if (!pullTab || isPullTabBusyRef.current) return;

    isPullTabBusyRef.current = true;
    pullTabTimelineRef.current?.kill();
    pullTabTimelineRef.current = playPullTabInteractionTimeline(
      pullTab,
      reducedMotion,
      () => {
        isPullTabBusyRef.current = false;
      }
    );
  }, [reducedMotion]);

  useEffect(() => {
    if (pullTabSignal > 0) {
      triggerPullTabAnimation();
    }
  }, [pullTabSignal, triggerPullTabAnimation]);

  // 4. Hotspot activation: orient Can_Root cleanly toward the inspection camera
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || !openingPlayed) return;
    const hotspot = getHotspotById(activeHotspotId);
    if (!hotspot) return;

    dragRef.current.velocityY = 0;
    dragRef.current.velocityX = 0;
    gsap.to(group.rotation, {
      x: 0.02,
      y: hotspot.targetRotationY,
      z: 0,
      duration: reducedMotion ? 0.2 : 0.85,
      ease: 'power3.inOut',
    });
  }, [activeHotspotId, openingPlayed, reducedMotion]);

  // 5. Explicit Reset View action
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || resetViewSignal === 0) return;

    dragRef.current.velocityY = 0;
    dragRef.current.velocityX = 0;
    const [rx, ry, rz] = flavour.motion.heroRotationOffset;
    gsap.to(group.rotation, {
      x: rx,
      y: ry,
      z: rz,
      duration: reducedMotion ? 0.2 : 0.85,
      ease: 'power3.inOut',
    });
    const heroGoal = getCameraPresetGoal('three-quarter', size.width, size.height);
    playCameraPresetTimeline(sharedCameraGoal, heroGoal, reducedMotion);
  }, [resetViewSignal, flavour.motion.heroRotationOffset, size.width, size.height, reducedMotion]);

  // 6. 360° Pointer Drag (Mouse & Touch) on WebGL canvas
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

  // 7. Scroll-driven 6-chapter storytelling (paused while dragging or inspecting hotspot)
  useEffect(() => {
    const group = productRootRef.current;
    if (!group || !openingPlayed || reducedMotion || typeof document === 'undefined') {
      return;
    }
    const triggerEl = document.getElementById('scroll-story-track');
    if (!triggerEl) return;

    const st = createScrollStoryTrigger(
      triggerEl,
      group,
      sharedCameraGoal,
      size.width,
      size.height,
      (chapter) => {
        if (!dragRef.current.isDragging && !useExperienceStore.getState().activeHotspotId) {
          setActiveChapter(chapter);
        }
      }
    );

    return () => {
      st.kill();
    };
  }, [openingPlayed, reducedMotion, size.width, size.height, setActiveChapter]);

  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
      pullTabTimelineRef.current?.kill();
    };
  }, []);

  // Inertial damping & subtle idle float
  useFrame((state, delta) => {
    const group = productRootRef.current;
    if (!group || !openingPlayed || transitionPhase !== 'idle') return;

    if (!dragRef.current.isDragging) {
      if (Math.abs(dragRef.current.velocityY) > 0.0001) {
        group.rotation.y += dragRef.current.velocityY;
        dragRef.current.velocityY *= Math.exp(-delta * 6.0);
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

    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      group.position.y = Math.sin(elapsed * 1.4) * flavour.motion.idleFloatY * 0.18;
    }
  });

  const handlePointerClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      if (e.object.name === 'Can_PullTab') {
        e.stopPropagation();
        triggerPullTabAnimation();
      }
    },
    [triggerPullTabAnimation]
  );

  return (
    <>
      <EnvironmentScene environment={flavour.environment} />

      <group ref={productRootRef} onClick={handlePointerClick}>
        <Suspense fallback={null}>
          <ProductAssembly flavour={flavour} onRigReady={handleRigReady} />
          <HotspotMarkers />
        </Suspense>
      </group>
    </>
  );
}
