'use client';

import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const DEG2RAD = Math.PI / 180;

/**
 * Shared mutable scroll state read directly by ThreadrushCan3D in useFrame
 * so zero React re-renders occur during scroll scrubbing.
 */
export const sharedThreadrush3DState = {
  progress: 0,
  visible: false,
  opacity: 0,
  isMobile: false,
  reducedMotion: false,
};

function createThreadrushLabelTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const size = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Base metallic dark-blue -> racing-red gradient
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#070b1a');
  bg.addColorStop(0.32, '#1d4ed8');
  bg.addColorStop(0.52, '#09090f');
  bg.addColorStop(0.74, '#b91c1c');
  bg.addColorStop(1, '#070b1a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Diagonal cyber-web geometric lines
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
  ctx.lineWidth = 4;
  for (let i = -4; i <= 12; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 220, 0);
    ctx.lineTo(i * 220 + 680, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i * 220 + 680, 0);
    ctx.lineTo(i * 220, size);
    ctx.stroke();
  }

  // Metallic silver top & bottom trim bands
  const silver = ctx.createLinearGradient(0, 0, size, 0);
  silver.addColorStop(0, '#94a3b8');
  silver.addColorStop(0.5, '#f8fafc');
  silver.addColorStop(1, '#94a3b8');
  ctx.fillStyle = silver;
  ctx.fillRect(0, 180, size, 20);
  ctx.fillRect(0, 1840, size, 20);

  // Front-facing ZYNTRA THREADRUSH wordmark centered at U = 0.5 (x = 1024)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 188px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('ZYNTRA', 1024, 640);

  ctx.fillStyle = '#60a5fa';
  ctx.font = '700 64px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('THREADRUSH', 1024, 744);

  // Stylized cyber emblem diamond in center
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(1024, 860);
  ctx.lineTo(1180, 1080);
  ctx.lineTo(1024, 1300);
  ctx.lineTo(868, 1080);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 60px sans-serif';
  ctx.fillText('WILD CHERRY + BLUE RASPBERRY', 1024, 1640);

  const tex = new THREE.CanvasTexture(canvas);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function ThreadrushCanMesh() {
  const gltf = useGLTF('/models/monster-master-can.glb');
  const pivotRef = useRef<THREE.Group>(null);
  const { gl } = useThree();

  const labelTex = useMemo(() => {
    const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return createThreadrushLabelTexture(maxAniso);
  }, [gl]);

  const canScene = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.traverse((obj) => {
      if (obj.name === 'Can_ClawEmblem') {
        obj.visible = false;
        return;
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const nextMats = mats.map((m) => {
          const copy = m.clone();
          if (copy instanceof THREE.MeshStandardMaterial) {
            if (copy.name === 'Mat_Can_Label') {
              copy.map = labelTex;
              copy.color.set('#ffffff');
              copy.metalness = 0.58;
              copy.roughness = 0.28;
              copy.envMapIntensity = 1.25;
              copy.needsUpdate = true;
            } else if (copy.name === 'Mat_Can_Metal') {
              copy.color.set('#e2e8f0');
              copy.metalness = 0.94;
              copy.roughness = 0.2;
              copy.envMapIntensity = 1.3;
              copy.needsUpdate = true;
            }
          }
          return copy;
        });
        mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
      }
    });
    return cloned;
  }, [gltf.scene, labelTex]);

  useEffect(() => {
    return () => {
      labelTex.dispose();
    };
  }, [labelTex]);

  useFrame((state, delta) => {
    const group = pivotRef.current;
    if (!group || !sharedThreadrush3DState.visible) return;

    const { progress, isMobile, reducedMotion } = sharedThreadrush3DState;
    // Speciality window: 0.63 .. 0.94, settle to neutral 0.94 .. 1.00
    const tSpec = Math.min(1, Math.max(0, (progress - 0.63) / 0.31));

    let tiltDegX = 0;
    let tiltDegY = 0;
    let spinRad = 0;

    if (!reducedMotion) {
      // Continuous 360° Y-axis revolution across speciality discovery
      spinRad = tSpec * Math.PI * 2.0;

      // Multi-axis tilt: -30° (Pos A) -> 0° (Pos B) -> +30° (Pos C) -> 0° (Hero settle)
      if (tSpec < 0.42) {
        const u = tSpec / 0.42;
        const ease = u * u * (3 - 2 * u);
        tiltDegX = -30 + 30 * ease;
        tiltDegY = -30 + 30 * ease;
      } else if (tSpec < 0.78) {
        const u = (tSpec - 0.42) / 0.36;
        const ease = u * u * (3 - 2 * u);
        tiltDegX = 30 * ease;
        tiltDegY = 30 * ease;
      } else {
        const u = (tSpec - 0.78) / 0.22;
        const ease = u * u * (3 - 2 * u);
        tiltDegX = 30 * (1 - ease);
        tiltDegY = 30 * (1 - ease);
      }

      if (isMobile) {
        tiltDegX *= 0.6;
        tiltDegY *= 0.6;
      }
    }

    const targetRotX = tiltDegX * DEG2RAD;
    const targetRotY = spinRad + tiltDegY * DEG2RAD;

    const k = 1 - Math.exp(-delta * 10);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, k);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, k);

    const targetScale = isMobile ? 0.8 : 1.05;
    group.scale.setScalar(targetScale);
    group.position.x = isMobile ? 0 : 0.068;
    group.position.y = isMobile ? -0.01 : 0;

    // Coordinated camera push-in during mid-specialities
    const pushIn = Math.sin(tSpec * Math.PI) * 0.065;
    const targetCamZ = (isMobile ? 0.44 : 0.34) - pushIn;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, k);
    state.camera.lookAt(group.position.x * 0.6, 0, 0);
  });

  return (
    <group ref={pivotRef}>
      <primitive object={canScene} />
    </group>
  );
}

export function ThreadrushCan3D({
  containerRef,
  isActive,
  isVisible = false,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
  isVisible?: boolean;
}) {
  return (
    <div
      ref={containerRef}
      className="threadrush-3d-layer"
      style={{ opacity: 0 }}
      aria-hidden="true"
    >
      <Canvas
        frameloop={isActive && isVisible ? 'always' : 'demand'}
        dpr={[1, 2]}
        camera={{ position: [0.04, 0.02, 0.34], fov: 35, near: 0.02, far: 10 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <ambientLight intensity={0.45} color="#cbd5e1" />
        <directionalLight position={[1.5, 2.2, 2.5]} intensity={2.1} color="#f8fafc" />
        <spotLight position={[-2.2, 1.0, -1.2]} intensity={3.2} color="#ef4444" angle={0.6} />
        <spotLight position={[2.2, 1.0, -1.2]} intensity={3.2} color="#3b82f6" angle={0.6} />
        <Environment resolution={256}>
          <Lightformer intensity={2.2} position={[2, 3, 2]} scale={[4, 4, 1]} color="#f8fafc" />
          <Lightformer intensity={1.8} position={[-3, 0.5, -1]} scale={[3, 4, 1]} color="#ef4444" />
          <Lightformer intensity={1.8} position={[3, 0.5, -1]} scale={[3, 4, 1]} color="#3b82f6" />
        </Environment>
        <Suspense fallback={null}>
          <ThreadrushCanMesh />
        </Suspense>
      </Canvas>
    </div>
  );
}

