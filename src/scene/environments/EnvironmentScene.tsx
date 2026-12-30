'use client';

import { useEffect, useMemo, useRef } from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import type { FlavourEnvironment } from '@/config/flavours/schema';
import { useExperienceStore } from '@/state/experienceStore';

/**
 * Lightweight radial studio backdrop gradient (single draw call, zero postprocessing).
 */
function StudioBackdrop({ accentColor }: { accentColor: string }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uAccent: { value: new THREE.Color(accentColor) },
      uBase: { value: new THREE.Color('#07080b') },
    }),
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    const target = new THREE.Color(accentColor);
    gsap.to(matRef.current.uniforms.uAccent.value, {
      r: target.r,
      g: target.g,
      b: target.b,
      duration: 0.85,
    });
  }, [accentColor]);

  return (
    <mesh position={[0, 0.02, -0.55]} renderOrder={-10}>
      <planeGeometry args={[3.2, 2.2]} />
      <shaderMaterial
        ref={matRef}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uAccent;
          uniform vec3 uBase;
          varying vec2 vUv;
          void main() {
            float d = distance(vUv, vec2(0.52, 0.48));
            float glow = smoothstep(0.65, 0.0, d) * 0.14;
            vec3 col = mix(uBase, uAccent, glow);
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

export function EnvironmentScene({
  environment,
}: {
  environment: FlavourEnvironment;
}) {
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const rimLeftRef = useRef<THREE.SpotLight>(null);
  const rimRightRef = useRef<THREE.SpotLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (keyRef.current) {
        const targetColor = new THREE.Color(environment.lights.key.color);
        gsap.to(keyRef.current.color, {
          r: targetColor.r,
          g: targetColor.g,
          b: targetColor.b,
          duration: 0.8,
        });
        gsap.to(keyRef.current, {
          intensity: environment.lights.key.intensity * 0.85,
          duration: 0.8,
        });
      }

      if (rimLeftRef.current) {
        const targetColor = new THREE.Color(environment.lights.rimLeft.color);
        gsap.to(rimLeftRef.current.color, {
          r: targetColor.r,
          g: targetColor.g,
          b: targetColor.b,
          duration: 0.8,
        });
        gsap.to(rimLeftRef.current, {
          intensity: environment.lights.rimLeft.intensity * 0.85,
          duration: 0.8,
        });
      }

      if (rimRightRef.current) {
        const targetColor = new THREE.Color(environment.lights.rimRight.color);
        gsap.to(rimRightRef.current.color, {
          r: targetColor.r,
          g: targetColor.g,
          b: targetColor.b,
          duration: 0.8,
        });
        gsap.to(rimRightRef.current, {
          intensity: environment.lights.rimRight.intensity * 0.85,
          duration: 0.8,
        });
      }

      if (ambientRef.current) {
        const targetColor = new THREE.Color(environment.lights.ambientFill.color);
        gsap.to(ambientRef.current.color, {
          r: targetColor.r,
          g: targetColor.g,
          b: targetColor.b,
          duration: 0.8,
        });
        gsap.to(ambientRef.current, {
          intensity: environment.lights.ambientFill.intensity * 0.85,
          duration: 0.8,
        });
      }
    });

    return () => ctx.revert();
  }, [environment]);

  return (
    <>
      <color attach="background" args={['#07080b']} />
      <fogExp2 attach="fog" args={['#07080b', environment.fogDensity]} />

      <StudioBackdrop accentColor={environment.backdropAccentColor} />

      {/* Subtle studio floor positioned 1mm below can bottom rim (-0.084 m) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.085, 0]}
        receiveShadow={qualityTier !== 'low'}
      >
        <circleGeometry args={[1.4, 48]} />
        <meshStandardMaterial
          color="#0b0d12"
          roughness={0.58}
          metalness={0.18}
        />
      </mesh>

      <ambientLight
        ref={ambientRef}
        color={environment.lights.ambientFill.color}
        intensity={environment.lights.ambientFill.intensity * 0.85}
      />

      {/* Main Studio Key Softbox */}
      <directionalLight
        ref={keyRef}
        position={[0.35, 0.42, 0.45]}
        color={environment.lights.key.color}
        intensity={environment.lights.key.intensity * 0.85}
        castShadow={qualityTier !== 'low'}
        shadow-mapSize-width={qualityTier === 'high' ? 1024 : 512}
        shadow-mapSize-height={qualityTier === 'high' ? 1024 : 512}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
      />

      {/* Secondary Cool Fill Light */}
      <directionalLight
        position={[-0.4, 0.15, 0.35]}
        color="#cbd5e1"
        intensity={0.5}
      />

      {/* Left & Right Flavour-Complementary Rim Lights */}
      <spotLight
        ref={rimLeftRef}
        position={environment.lights.rimLeft.position}
        color={environment.lights.rimLeft.color}
        intensity={environment.lights.rimLeft.intensity * 0.85}
        angle={0.55}
        penumbra={0.85}
      />

      <spotLight
        ref={rimRightRef}
        position={environment.lights.rimRight.position}
        color={environment.lights.rimRight.color}
        intensity={environment.lights.rimRight.intensity * 0.85}
        angle={0.55}
        penumbra={0.85}
      />

      {/* Procedural Beverage-Studio Softbox IBL (zero external HDRI fetch) */}
      <Environment
        resolution={qualityTier === 'high' ? 256 : 128}
        environmentIntensity={Math.min(environment.hdriIntensity, 0.85)}
      >
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffffff"
          position={[0, 3.5, 1.5]}
          scale={[5, 1.8, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.85}
          color={environment.lights.rimLeft.color}
          position={[-3.2, 0.4, 0.8]}
          scale={[1.4, 6, 1]}
          rotation={[0, Math.PI / 2.3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.75}
          color={environment.lights.rimRight.color}
          position={[3.2, 0.4, 0.8]}
          scale={[1.4, 6, 1]}
          rotation={[0, -Math.PI / 2.3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#e2e8f0"
          position={[0, -2.5, 2.0]}
          scale={[4, 2, 1]}
          rotation={[-Math.PI / 3, 0, 0]}
        />
      </Environment>

      {qualityTier !== 'low' ? (
        <ContactShadows
          position={[0, -0.0842, 0]}
          opacity={0.65}
          scale={0.6}
          blur={2.2}
          far={0.25}
          resolution={qualityTier === 'high' ? 512 : 256}
        />
      ) : null}
    </>
  );
}
