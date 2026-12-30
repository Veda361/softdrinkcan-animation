'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import type { FlavourEnvironment } from '@/config/flavours/schema';
import { useExperienceStore } from '@/state/experienceStore';
import { sharedLightingRig } from '@/timelines/productTimelines';
import { AtmosphericParticles } from './AtmosphericParticles';

function StudioBackdrop({
  accentColor,
  baseColor,
}: {
  accentColor: string;
  baseColor: string;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uAccent: { value: new THREE.Color(accentColor) },
      uBase: { value: new THREE.Color(baseColor) },
    }),
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    const targetAccent = new THREE.Color(accentColor);
    const targetBase = new THREE.Color(baseColor);
    const ctx = gsap.context(() => {
      gsap.to(matRef.current!.uniforms.uAccent.value, {
        r: targetAccent.r,
        g: targetAccent.g,
        b: targetAccent.b,
        duration: 0.9,
        ease: 'power2.out',
      });
      gsap.to(matRef.current!.uniforms.uBase.value, {
        r: targetBase.r,
        g: targetBase.g,
        b: targetBase.b,
        duration: 0.9,
        ease: 'power2.out',
      });
    });
    return () => ctx.revert();
  }, [accentColor, baseColor]);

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
            float glow = smoothstep(0.65, 0.0, d) * 0.15;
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
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const rimLeftRef = useRef<THREE.SpotLight>(null);
  const rimRightRef = useRef<THREE.SpotLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const bgRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.FogExp2>(null);
  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const baseIntensities = useRef({
    key: environment.lights.key.intensity * 0.85,
    fill: environment.lights.fill.intensity,
    rimLeft: environment.lights.rimLeft.intensity * 0.85,
    rimRight: environment.lights.rimRight.intensity * 0.85,
    ambient: environment.lights.ambientFill.intensity * 0.85,
    rimLeftColor: new THREE.Color(environment.lights.rimLeft.color),
  });
  const electricGreen = useMemo(() => new THREE.Color('#95ff00'), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const bgTarget = new THREE.Color(environment.backgroundColor);
      const fogTarget = new THREE.Color(environment.fogColor);
      const floorTarget = new THREE.Color(environment.floorColor);

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          r: bgTarget.r,
          g: bgTarget.g,
          b: bgTarget.b,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
      if (fogRef.current) {
        gsap.to(fogRef.current.color, {
          r: fogTarget.r,
          g: fogTarget.g,
          b: fogTarget.b,
          duration: 0.9,
          ease: 'power2.out',
        });
        gsap.to(fogRef.current, {
          density: environment.fogDensity,
          duration: 0.9,
        });
      }
      if (floorMatRef.current) {
        gsap.to(floorMatRef.current.color, {
          r: floorTarget.r,
          g: floorTarget.g,
          b: floorTarget.b,
          duration: 0.9,
          ease: 'power2.out',
        });
        gsap.to(floorMatRef.current, {
          roughness: environment.floorRoughness,
          duration: 0.9,
        });
      }

      if (keyRef.current) {
        const c = new THREE.Color(environment.lights.key.color);
        gsap.to(keyRef.current.color, { r: c.r, g: c.g, b: c.b, duration: 0.85 });
        gsap.to(baseIntensities.current, {
          key: environment.lights.key.intensity * 0.85,
          duration: 0.85,
        });
      }

      if (fillRef.current) {
        const c = new THREE.Color(environment.lights.fill.color);
        gsap.to(fillRef.current.color, { r: c.r, g: c.g, b: c.b, duration: 0.85 });
        gsap.to(baseIntensities.current, {
          fill: environment.lights.fill.intensity,
          duration: 0.85,
        });
      }

      if (rimLeftRef.current) {
        const c = new THREE.Color(environment.lights.rimLeft.color);
        gsap.to(baseIntensities.current.rimLeftColor, {
          r: c.r,
          g: c.g,
          b: c.b,
          duration: 0.85,
        });
        gsap.to(baseIntensities.current, {
          rimLeft: environment.lights.rimLeft.intensity * 0.85,
          duration: 0.85,
        });
      }

      if (rimRightRef.current) {
        const c = new THREE.Color(environment.lights.rimRight.color);
        gsap.to(rimRightRef.current.color, { r: c.r, g: c.g, b: c.b, duration: 0.85 });
        gsap.to(baseIntensities.current, {
          rimRight: environment.lights.rimRight.intensity * 0.85,
          duration: 0.85,
        });
      }

      if (ambientRef.current) {
        const c = new THREE.Color(environment.lights.ambientFill.color);
        gsap.to(ambientRef.current.color, { r: c.r, g: c.g, b: c.b, duration: 0.85 });
        gsap.to(baseIntensities.current, {
          ambient: environment.lights.ambientFill.intensity * 0.85,
          duration: 0.85,
        });
      }
    });

    return () => ctx.revert();
  }, [environment]);

  useFrame(() => {
    if (keyRef.current) {
      keyRef.current.intensity = baseIntensities.current.key * sharedLightingRig.keyScale;
    }
    if (fillRef.current) {
      fillRef.current.intensity = baseIntensities.current.fill * sharedLightingRig.fillScale;
    }
    if (ambientRef.current) {
      ambientRef.current.intensity =
        baseIntensities.current.ambient * sharedLightingRig.ambientScale;
    }
    if (rimLeftRef.current) {
      rimLeftRef.current.intensity =
        baseIntensities.current.rimLeft * sharedLightingRig.rimScale;
      scratchColor
        .copy(baseIntensities.current.rimLeftColor)
        .lerp(electricGreen, sharedLightingRig.greenEnergyPulse);
      rimLeftRef.current.color.copy(scratchColor);
    }
    if (rimRightRef.current) {
      rimRightRef.current.intensity =
        baseIntensities.current.rimRight * sharedLightingRig.rimScale;
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={['#050505']} />
      <fogExp2 ref={fogRef} attach="fog" args={['#050505', environment.fogDensity]} />

      <StudioBackdrop
        accentColor={environment.backdropAccentColor}
        baseColor={environment.backgroundColor}
      />
      <AtmosphericParticles
        accentColor={environment.particleColor}
        opacity={environment.particleOpacity}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.085, 0]}
        receiveShadow={qualityTier !== 'low'}
      >
        <circleGeometry args={[1.4, 48]} />
        <meshStandardMaterial
          ref={floorMatRef}
          color="#101010"
          roughness={0.58}
          metalness={0.18}
        />
      </mesh>

      <ambientLight
        ref={ambientRef}
        color={environment.lights.ambientFill.color}
        intensity={environment.lights.ambientFill.intensity * 0.85}
      />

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

      <directionalLight
        ref={fillRef}
        position={[-0.4, 0.15, 0.35]}
        color={environment.lights.fill.color}
        intensity={environment.lights.fill.intensity}
      />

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
