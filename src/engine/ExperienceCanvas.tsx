'use client';

import React, { Component, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { QualityManager } from './QualityManager';
import { StageDirector } from './StageDirector';
import { useExperienceStore } from '@/state/experienceStore';

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback" role="alert">
          <div>
            <p>3D stage encountered a rendering error.</p>
            <p className="fallback-detail">{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function ExperienceCanvas() {
  const [contextLost, setContextLost] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const retryLoadSignal = useExperienceStore((s) => s.retryLoadSignal);
  const setLoadingProgress = useExperienceStore((s) => s.setLoadingProgress);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const ctx =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!ctx) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Track real GLB & texture loading progress via Three.js DefaultLoadingManager
  useEffect(() => {
    const manager = THREE.DefaultLoadingManager;
    const prevProgress = manager.onProgress;
    const prevLoad = manager.onLoad;
    const prevError = manager.onError;

    manager.onProgress = (_url, loaded, total) => {
      if (total > 0) {
        setLoadingProgress(Math.min(99, (loaded / total) * 100));
      }
      prevProgress?.(_url, loaded, total);
    };

    manager.onLoad = () => {
      setLoadingProgress(100);
      prevLoad?.();
    };

    manager.onError = (url) => {
      useExperienceStore
        .getState()
        .setAssetStatus('error', `Failed to load asset: ${url}`);
      prevError?.(url);
    };

    return () => {
      manager.onProgress = prevProgress;
      manager.onLoad = prevLoad;
      manager.onError = prevError;
    };
  }, [setLoadingProgress, retryLoadSignal]);

  if (!webglSupported) {
    return (
      <div className="webgl-fallback" role="status">
        <p>WebGL is unavailable on this device. Viewing product overview mode.</p>
      </div>
    );
  }

  if (contextLost) {
    return (
      <div className="webgl-fallback" role="status">
        <div>
          <p>WebGL rendering context was interrupted.</p>
          <button
            type="button"
            className="preloader-retry"
            onClick={() => window.location.reload()}
          >
            Restore 3D Stage
          </button>
        </div>
      </div>
    );
  }

  const dpr: [number, number] =
    qualityTier === 'high' ? [1, 2] : qualityTier === 'medium' ? [1, 1.5] : [1, 1];

  return (
    <CanvasErrorBoundary>
      <Canvas
        key={retryLoadSignal}
        shadows={qualityTier !== 'low'}
        dpr={dpr}
        camera={{ fov: 35, near: 0.02, far: 25, position: [0, 0.015, 0.35] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          gl.domElement.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <QualityManager />
        <CameraRig />
        <StageDirector />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
