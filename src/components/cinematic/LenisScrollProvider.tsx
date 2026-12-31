'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useExperienceStore } from '@/state/experienceStore';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

let activeLenis: Lenis | null = null;

export function scrollToTargetId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, { duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function LenisScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.14,
      wheelMultiplier: 1.05,
      smoothWheel: !reducedMotion,
      syncTouch: false,
      overscroll: true,
    });

    activeLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (timeSeconds: number) => {
      lenis.raf(timeSeconds * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [reducedMotion]);

  return <>{children}</>;
}

