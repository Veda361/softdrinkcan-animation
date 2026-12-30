'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ZYNTRA_PRODUCT_CONFIG } from '@/config/zyntraProductConfig';
import { useExperienceStore } from '@/state/experienceStore';
import { evaluateSpecialityState } from '@/timelines/SpecialityTimeline';
import type { SpecialityAnnotationRefs } from './SpecialityAnnotation';
import { ZyntraVideoStage } from './ZyntraVideoStage';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ZyntraHero() {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const [isMobile, setIsMobile] = useState(false);

  const heroTrackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finalHeroRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const annotationRefs = useRef<Array<SpecialityAnnotationRefs>>([]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const setAnnotationRefs = useCallback(
    (index: number) => (refs: SpecialityAnnotationRefs) => {
      annotationRefs.current[index] = refs;
    },
    []
  );

  const handleExploreClick = useCallback(() => {
    const target = document.getElementById(ZYNTRA_PRODUCT_CONFIG.finalHero.ctaTargetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const trackEl = heroTrackRef.current;
    const video = videoRef.current;
    if (!trackEl || !video) return;

    let destroyed = false;
    let rafId = 0;
    let duration = 0;
    let targetProgress = 0;
    let needsSeek = false;

    const ensurePaused = () => {
      if (!video.paused) video.pause();
    };

    const clampToSeekable = (t: number): number => {
      if (video.seekable && video.seekable.length > 0) {
        const minT = video.seekable.start(0);
        const maxT = Math.max(minT, video.seekable.end(video.seekable.length - 1) - 0.001);
        return Math.min(maxT, Math.max(minT, t));
      }
      return Math.min(Math.max(0, duration - 0.001), Math.max(0, t));
    };

    const applySeekIfReady = () => {
      if (destroyed || reducedMotion) return;
      if (duration <= 0 || video.readyState < 1) return;
      const desiredTime = clampToSeekable(targetProgress * duration);
      if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
        video.currentTime = desiredTime;
        needsSeek = false;
      }
    };

    const scheduleSeek = () => {
      if (rafId || destroyed || reducedMotion) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applySeekIfReady();
        if (needsSeek && !destroyed) scheduleSeek();
      });
    };

    const updateOverlays = (p: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      ZYNTRA_PRODUCT_CONFIG.specialities.forEach((spec, idx) => {
        const refs = annotationRefs.current[idx];
        if (!refs?.root) return;
        const st = evaluateSpecialityState(
          p,
          spec.progressRange[0],
          spec.progressRange[1],
          reducedMotion
        );
        refs.root.style.opacity = st.opacity.toFixed(3);
        if (refs.line) {
          refs.line.style.strokeDashoffset = (100 * (1 - st.drawProgress)).toFixed(2);
        }
        if (refs.marker) {
          refs.marker.style.transform = `translate(-50%, -50%) scale(${st.markerScale.toFixed(3)})`;
        }
        if (refs.label) {
          refs.label.style.transform = `translate3d(0, ${st.translateY.toFixed(2)}px, 0)`;
        }
      });

      if (finalHeroRef.current) {
        const start = ZYNTRA_PRODUCT_CONFIG.finalHero.progressStart;
        const heroOpacity =
          p < start ? 0 : Math.min(1, (p - start) / Math.max(0.01, 1 - start));
        finalHeroRef.current.style.opacity = heroOpacity.toFixed(3);
        finalHeroRef.current.style.pointerEvents = heroOpacity > 0.2 ? 'auto' : 'none';
      }
    };

    const onLoadedMetadata = () => {
      if (destroyed) return;
      duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      ensurePaused();
      needsSeek = true;
      scheduleSeek();
    };

    const onSeeked = () => {
      if (destroyed) return;
      ensurePaused();
      if (needsSeek) scheduleSeek();
    };

    const onVisibilityChange = () => {
      if (destroyed) return;
      ensurePaused();
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && needsSeek) {
        scheduleSeek();
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('play', ensurePaused);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (video.readyState >= 1) onLoadedMetadata();
    updateOverlays(0);

    const st = ScrollTrigger.create({
      trigger: trackEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        targetProgress = p;
        if (!reducedMotion) {
          needsSeek = true;
          applySeekIfReady();
          if (needsSeek) scheduleSeek();
        }
        updateOverlays(p);
      },
    });

    ScrollTrigger.refresh();

    return () => {
      destroyed = true;
      st.kill();
      if (rafId) window.cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('play', ensurePaused);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ensurePaused();
    };
  }, [reducedMotion]);

  return (
    <section
      id="zyntra-hero"
      ref={heroTrackRef}
      className="zyntra-hero-track"
      aria-label="ZYNTRA cinematic product hero"
    >
      <ZyntraVideoStage
        config={ZYNTRA_PRODUCT_CONFIG}
        videoRef={videoRef}
        finalHeroRef={finalHeroRef}
        progressBarRef={progressBarRef}
        isMobile={isMobile}
        setAnnotationRefs={setAnnotationRefs}
        onExploreClick={handleExploreClick}
      />
    </section>
  );
}

