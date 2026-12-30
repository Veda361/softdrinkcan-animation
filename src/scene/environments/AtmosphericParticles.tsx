'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { useExperienceStore } from '@/state/experienceStore';

/**
 * Lightweight single-draw-call atmospheric particle field with smooth GSAP
 * colour and opacity transitions across editions.
 */
export function AtmosphericParticles({
  accentColor,
  opacity = 0.35,
}: {
  accentColor: string;
  opacity?: number;
}) {
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const pointsRef = useRef<THREE.Points>(null);

  const count = qualityTier === 'high' ? 60 : qualityTier === 'medium' ? 28 : 0;

  const geometry = useMemo(() => {
    if (count === 0) return null;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.346) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      positions[i * 3] = (r1 - 0.5) * 0.65;
      positions[i * 3 + 1] = (r2 - 0.5) * 0.45;
      positions[i * 3 + 2] = (r3 - 0.5) * 0.5 - 0.08;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.0022,
      color: new THREE.Color(accentColor),
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  useEffect(() => {
    const target = new THREE.Color(accentColor);
    const ctx = gsap.context(() => {
      gsap.to(material.color, {
        r: target.r,
        g: target.g,
        b: target.b,
        duration: 0.9,
        ease: 'power2.out',
      });
      gsap.to(material, {
        opacity,
        duration: 0.9,
        ease: 'power2.out',
      });
    });
    return () => ctx.revert();
  }, [accentColor, opacity, material]);

  useEffect(() => {
    return () => {
      geometry?.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion || count === 0) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      state.pointer.x * 0.015,
      1 - Math.exp(-delta * 2.5)
    );
  });

  if (!geometry || count === 0) return null;

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
