'use client';

import { useEffect, useRef } from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import type { FlavourEnvironment } from '@/config/flavours/schema';
import { useExperienceStore } from '@/state/experienceStore';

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
          intensity: environment.lights.key.intensity,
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
          intensity: environment.lights.rimLeft.intensity,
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
          intensity: environment.lights.rimRight.intensity,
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
          intensity: environment.lights.ambientFill.intensity,
          duration: 0.8,
        });
      }
    });

    return () => ctx.revert();
  }, [environment]);

  return (
    <>
      <color attach="background" args={[environment.backgroundColor]} />
      <fogExp2
        attach="fog"
        args={[environment.fogColor, environment.fogDensity]}
      />

      <ambientLight
        ref={ambientRef}
        color={environment.lights.ambientFill.color}
        intensity={environment.lights.ambientFill.intensity}
      />

      <directionalLight
        ref={keyRef}
        position={environment.lights.key.position}
        color={environment.lights.key.color}
        intensity={environment.lights.key.intensity}
        castShadow={qualityTier !== 'low'}
        shadow-mapSize-width={qualityTier === 'high' ? 1024 : 512}
        shadow-mapSize-height={qualityTier === 'high' ? 1024 : 512}
      />

      <spotLight
        ref={rimLeftRef}
        position={environment.lights.rimLeft.position}
        color={environment.lights.rimLeft.color}
        intensity={environment.lights.rimLeft.intensity}
        angle={0.55}
        penumbra={0.8}
      />

      <spotLight
        ref={rimRightRef}
        position={environment.lights.rimRight.position}
        color={environment.lights.rimRight.color}
        intensity={environment.lights.rimRight.intensity}
        angle={0.55}
        penumbra={0.8}
      />

      {/* Procedural Studio IBL via Lightformers (zero external HDRI network dependency) */}
      <Environment
        resolution={qualityTier === 'high' ? 256 : 128}
        environmentIntensity={environment.hdriIntensity}
      >
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[0, 4, 2]}
          scale={[6, 2, 1]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color={environment.lights.rimLeft.color}
          position={[-4, 1, -2]}
          scale={[2, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          color={environment.lights.rimRight.color}
          position={[4, 1, -2]}
          scale={[2, 6, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      {qualityTier !== 'low' ? (
        <ContactShadows
          position={[0, -0.11, 0]}
          opacity={0.55}
          scale={1.5}
          blur={2.4}
          far={0.8}
          resolution={qualityTier === 'high' ? 512 : 256}
        />
      ) : null}
    </>
  );
}
