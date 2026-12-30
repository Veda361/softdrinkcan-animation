'use client';

import React, { Component, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import type { FlavourConfig } from '@/config/flavours/schema';
import { getAdjacentFlavours } from '@/config/flavours';
import { applyFlavourMaterialOverrides } from '@/scene/materials/canMaterials';
import { useExperienceStore } from '@/state/experienceStore';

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

  static getDerivedStateFromProps(
    nextProps: ModelErrorBoundaryProps,
    prevState: ModelErrorBoundaryState
  ): ModelErrorBoundaryState | null {
    // Reset error boundary when switching to a different flavour
    if (prevState.hasError && nextProps.flavourId) {
      return null;
    }
    return null;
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

function LoadedCanModel({ flavour }: { flavour: FlavourConfig }) {
  const gltf = useGLTF(flavour.assets.canGlb);
  const setAssetStatus = useExperienceStore((s) => s.setAssetStatus);

  useEffect(() => {
    applyFlavourMaterialOverrides(gltf.materials, flavour.materials);
    setAssetStatus('ready', null);
  }, [gltf, flavour.materials, setAssetStatus]);

  return <primitive object={gltf.scene} />;
}

function LoadedPropsModel({ propsGlb }: { propsGlb: string }) {
  const gltf = useGLTF(propsGlb);
  return <primitive object={gltf.scene} />;
}

export function ProductAssembly({ flavour }: { flavour: FlavourConfig }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const adjacent = getAdjacentFlavours(flavour.id);
    const preload = () => {
      adjacent.forEach((f) => {
        // Preload only when browser is idle; errors are ignored here
        try {
          useGLTF.preload(f.assets.canGlb);
        } catch {
          // Handled on mount by ModelErrorBoundary if asset is absent
        }
      });
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 400);
    return () => clearTimeout(timer);
  }, [flavour.id]);

  return (
    <ModelErrorBoundary key={flavour.id} flavourId={flavour.id} canGlb={flavour.assets.canGlb}>
      <LoadedCanModel flavour={flavour} />
      {flavour.assets.propsGlb ? (
        <LoadedPropsModel propsGlb={flavour.assets.propsGlb} />
      ) : null}
    </ModelErrorBoundary>
  );
}
