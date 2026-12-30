'use client';

import React, { Component, useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import type * as THREE from 'three';
import type { FlavourConfig } from '@/config/flavours/schema';
import { getAdjacentFlavours } from '@/config/flavours';
import {
  applyFlavourMaterialOverrides,
  disposeCachedTextures,
  preloadFlavourTextures,
} from '@/scene/materials/canMaterials';
import { useExperienceStore } from '@/state/experienceStore';

export interface ComponentTransform {
  position: [number, number, number];
  rotation: [number, number, number];
}

export interface CanRigHandles {
  canRoot: THREE.Object3D | null;
  canBody: THREE.Object3D | null;
  canTopRim: THREE.Object3D | null;
  canPullTab: THREE.Object3D | null;
  canCondensation: THREE.Object3D | null;
  canClawEmblem: THREE.Object3D | null;
  initialTransforms: Record<string, ComponentTransform>;
}

interface ModelErrorBoundaryProps {
  flavourId: string;
  canGlb: string;
  children: React.ReactNode;
}

interface ModelErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  ModelErrorBoundaryProps,
  ModelErrorBoundaryState
> {
  state: ModelErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModelErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    useExperienceStore
      .getState()
      .setAssetStatus(
        'missing-glb',
        `Missing Blender asset (${this.props.canGlb}): ${error.message}`
      );
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function LoadedCanModel({
  flavour,
  onRigReady,
}: {
  flavour: FlavourConfig;
  onRigReady?: (handles: CanRigHandles) => void;
}) {
  const gltf = useGLTF(flavour.assets.canGlb);
  const setAssetStatus = useExperienceStore((s) => s.setAssetStatus);

  const handles = useMemo<CanRigHandles>(() => {
    const scene = gltf.scene;
    const canCondensation = scene.getObjectByName('Can_Condensation') ?? null;

    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const isCondensation = obj.name === 'Can_Condensation';
        obj.castShadow = !isCondensation;
        obj.receiveShadow = !isCondensation;
      }
    });

    const canRoot = scene.getObjectByName('Can_Root') ?? scene;
    const canBody = scene.getObjectByName('Can_Body') ?? null;
    const canTopRim = scene.getObjectByName('Can_TopRim') ?? null;
    const canPullTab = scene.getObjectByName('Can_PullTab') ?? null;
    const canClawEmblem = scene.getObjectByName('Can_ClawEmblem') ?? null;

    const initialTransforms: Record<string, ComponentTransform> = {};
    [canBody, canTopRim, canPullTab, canCondensation, canClawEmblem].forEach(
      (obj) => {
        if (obj) {
          initialTransforms[obj.name] = {
            position: [obj.position.x, obj.position.y, obj.position.z],
            rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
          };
        }
      }
    );

    return {
      canRoot,
      canBody,
      canTopRim,
      canPullTab,
      canCondensation,
      canClawEmblem,
      initialTransforms,
    };
  }, [gltf.scene]);

  useEffect(() => {
    onRigReady?.(handles);
  }, [handles, onRigReady]);

  useEffect(() => {
    let cancelled = false;
    applyFlavourMaterialOverrides(
      gltf.materials,
      flavour.materials,
      flavour.assets,
      () => cancelled
    )
      .then(() => {
        if (!cancelled) setAssetStatus('ready', null);
      })
      .catch((err: Error) => {
        if (!cancelled) setAssetStatus('error', err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [gltf.materials, flavour.materials, flavour.assets, setAssetStatus]);

  return <primitive object={gltf.scene} />;
}

export function ProductAssembly({
  flavour,
  onRigReady,
}: {
  flavour: FlavourConfig;
  onRigReady?: (handles: CanRigHandles) => void;
}) {
  useEffect(() => {
    return () => {
      disposeCachedTextures();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const adjacent = getAdjacentFlavours(flavour.id);
    const preload = () => {
      adjacent.forEach((f) => {
        preloadFlavourTextures(f.assets);
      });
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 350);
    return () => clearTimeout(timer);
  }, [flavour.id]);

  return (
    <ModelErrorBoundary
      key={flavour.assets.canGlb}
      flavourId={flavour.id}
      canGlb={flavour.assets.canGlb}
    >
      <LoadedCanModel flavour={flavour} onRigReady={onRigReady} />
    </ModelErrorBoundary>
  );
}
