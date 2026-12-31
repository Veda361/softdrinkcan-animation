'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ZYNTRA_EDITIONS,
  type ZyntraEditionConfig,
} from '@/config/zyntraEditions';
import { useExperienceStore } from '@/state/experienceStore';
import { evaluateSpecialityState } from '@/timelines/SpecialityTimeline';
import type { SpecialityAnnotationRefs } from './SpecialityAnnotation';
import { sharedThreadrush3DState } from './ThreadrushCan3D';
import { ZyntraVideoStage } from './ZyntraVideoStage';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function ZyntraEditionSection({
  edition,
  allEditions,
  activeEditionId,
  isMobile,
  reducedMotion,
  onEnterEdition,
  onSelectEdition,
  onExploreClick,
}: {
  edition: ZyntraEditionConfig;
  allEditions: ZyntraEditionConfig[];
  activeEditionId: 'original' | 'blackout' | 'threadrush';
  isMobile: boolean;
  reducedMotion: boolean;
  onEnterEdition: (id: 'original' | 'blackout' | 'threadrush') => void;
  onSelectEdition: (id: 'original' | 'blackout' | 'threadrush') => void;
  onExploreClick: (targetId: string) => void;
}) {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finalHeroRef = useRef<HTMLDivElement | null>(null);
  const can3DRef = useRef<HTMLDivElement | null>(null);
  const annotationRefs = useRef<Array<SpecialityAnnotationRefs>>([]);

  const setAnnotationRefs = useCallback(
    (index: number) => (refs: SpecialityAnnotationRefs) => {
      annotationRefs.current[index] = refs;
    },
    []
  );

  useEffect(() => {
    const trackEl = trackRef.current;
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
      edition.specialities.forEach((spec, idx) => {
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
        const start = edition.finalHero.progressStart;
        const heroOpacity =
          p < start ? 0 : Math.min(1, (p - start) / Math.max(0.01, 1 - start));
        finalHeroRef.current.style.opacity = heroOpacity.toFixed(3);
        finalHeroRef.current.style.pointerEvents = heroOpacity > 0.2 ? 'auto' : 'none';
      }

      if (edition.id === 'threadrush' && can3DRef.current) {
        let canOpacity = 0;
        if (p >= 0.63 && p <= 0.96) {
          const fadeIn = Math.min(1, (p - 0.63) / 0.04);
          const fadeOut = Math.min(1, (0.96 - p) / 0.03);
          canOpacity = Math.min(fadeIn, fadeOut);
        }
        can3DRef.current.style.opacity = canOpacity.toFixed(3);
        sharedThreadrush3DState.progress = p;
        sharedThreadrush3DState.opacity = canOpacity;
        sharedThreadrush3DState.visible = canOpacity > 0.02;
        sharedThreadrush3DState.isMobile = isMobile;
        sharedThreadrush3DState.reducedMotion = reducedMotion;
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
      onEnter: () => onEnterEdition(edition.id),
      onEnterBack: () => onEnterEdition(edition.id),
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
  }, [edition, isMobile, reducedMotion, onEnterEdition]);

  return (
    <section
      id={`zyntra-edition-${edition.id}`}
      ref={trackRef}
      className={`zyntra-hero-track is-${edition.id}`}
      style={
        {
          '--ed-accent': edition.theme.accent,
          '--ed-secondary': edition.theme.secondary,
          '--ed-glow': edition.theme.glow,
          '--ed-surface': edition.theme.surface,
          '--ed-border': edition.theme.border,
          '--ed-text': edition.theme.text,
          '--ed-summary': edition.theme.summaryText,
          '--ed-pointer': edition.theme.pointerStroke,
        } as React.CSSProperties
      }
      aria-label={`${edition.productName} ${edition.editionName} cinematic experience`}
    >
      <ZyntraVideoStage
        edition={edition}
        allEditions={allEditions}
        activeEditionId={activeEditionId}
        videoRef={videoRef}
        finalHeroRef={finalHeroRef}
        can3DRef={can3DRef}
        isMobile={isMobile}
        setAnnotationRefs={setAnnotationRefs}
        onExploreClick={onExploreClick}
        onSelectEdition={onSelectEdition}
      />
    </section>
  );
}

export function ZyntraHero() {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);
  const [activeEditionId, setActiveEditionId] = useState<'original' | 'blackout' | 'threadrush'>('original');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onMotionChange);

    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => {
      media.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', check);
    };
  }, [setReducedMotion]);

  const handleExploreClick = useCallback((targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectEdition = useCallback((editionId: 'original' | 'blackout' | 'threadrush') => {
    setActiveEditionId(editionId);
    const el = document.getElementById(`zyntra-edition-${editionId}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <div id="zyntra-hero">
      <ZyntraEditionSection
        edition={ZYNTRA_EDITIONS[0]}
        allEditions={ZYNTRA_EDITIONS}
        activeEditionId={activeEditionId}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        onEnterEdition={setActiveEditionId}
        onSelectEdition={handleSelectEdition}
        onExploreClick={handleExploreClick}
      />

      <div id="zyntra-edition-transition" className="zyntra-edition-bridge" aria-hidden="true">
        <div className="zyntra-bridge-inner">
          <p className="zyntra-bridge-kicker">EDITION 02 / FLAVOUR TRANSITION</p>
          <h2 className="zyntra-bridge-title">BLACKOUT</h2>
          <p className="zyntra-bridge-sub">BLACKCURRANT · DARK GRAPE · MATTE GRAPHITE</p>
        </div>
      </div>

      <ZyntraEditionSection
        edition={ZYNTRA_EDITIONS[1]}
        allEditions={ZYNTRA_EDITIONS}
        activeEditionId={activeEditionId}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        onEnterEdition={setActiveEditionId}
        onSelectEdition={handleSelectEdition}
        onExploreClick={handleExploreClick}
      />

      <div id="zyntra-edition-transition-threadrush" className="zyntra-edition-bridge is-threadrush-bridge" aria-hidden="true">
        <div className="zyntra-bridge-inner">
          <p className="zyntra-bridge-kicker">EDITION 03 / HIGH-VELOCITY EDITION</p>
          <h2 className="zyntra-bridge-title">THREADRUSH</h2>
          <p className="zyntra-bridge-sub">WILD CHERRY · BLUE RASPBERRY · RACING RED</p>
        </div>
      </div>

      <ZyntraEditionSection
        edition={ZYNTRA_EDITIONS[2]}
        allEditions={ZYNTRA_EDITIONS}
        activeEditionId={activeEditionId}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        onEnterEdition={setActiveEditionId}
        onSelectEdition={handleSelectEdition}
        onExploreClick={handleExploreClick}
      />
    </div>
  );
}
