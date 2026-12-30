'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProductStoryConfig } from '@/config/products/schema';
import { CinematicBrandSignature } from './CinematicBrandSignature';
import { IngredientReveal } from './IngredientReveal';
import { NutritionSpecification } from './NutritionSpecification';
import { ProductStoryProgress } from './ProductStoryProgress';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const VIDEO_STAGE_END = 0.44;
const INGREDIENT_WINDOWS: Array<[number, number]> = [
  [0.44, 0.56],
  [0.56, 0.68],
  [0.68, 0.80],
  [0.80, 0.90],
];
const SPEC_WINDOW: [number, number] = [0.90, 1.0];

function bandWeight(p: number, start: number, end: number, holdEnd = false): number {
  if (p < start) return 0;
  if (p > end && !holdEnd) return 0;
  if (p >= end && holdEnd) return 1;
  const span = end - start;
  const t = Math.min(1, Math.max(0, (p - start) / span));
  const fadeIn = Math.min(1, t / 0.22);
  const fadeOut = holdEnd ? 1 : Math.min(1, (1 - t) / 0.2);
  return Math.min(fadeIn, fadeOut);
}

export function ProductStoryChapter({
  product,
  allProducts,
  activeChapterId,
  shouldLoadVideo,
  reducedMotion,
  isLastChapter,
  onEnterChapter,
  onSelectChapter,
}: {
  product: ProductStoryConfig;
  allProducts: ProductStoryConfig[];
  activeChapterId: string;
  shouldLoadVideo: boolean;
  reducedMotion: boolean;
  isLastChapter: boolean;
  onEnterChapter: (id: string) => void;
  onSelectChapter: (id: string) => void;
}) {
  const chapterRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const stageLabelRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ingredientStageRef = useRef<HTMLDivElement | null>(null);
  const specPanelRef = useRef<HTMLDivElement | null>(null);

  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const counterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const secondaryCounterRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const chapterEl = chapterRef.current;
    const video = videoRef.current;
    if (!chapterEl || !video) return;

    let destroyed = false;
    let rafId = 0;
    let duration = 0;
    let targetVideoProgress = 0;
    let needsSeek = false;
    let lastStageLabel = '';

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
      if (destroyed || reducedMotion || !shouldLoadVideo) return;
      if (duration <= 0 || video.readyState < 1) return;
      const desiredTime = clampToSeekable(targetVideoProgress * duration);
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

    const updateStoryVisuals = (p: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      // Stage label (only mutate DOM when text changes)
      const label =
        p < VIDEO_STAGE_END
          ? '01 — CINEMATIC REVEAL'
          : p < SPEC_WINDOW[0]
            ? '02 — INGREDIENT DISCOVERY'
            : p < 0.96 || isLastChapter
              ? '03 — NUTRITION'
              : '04 — NEXT EDITION';
      if (stageLabelRef.current && label !== lastStageLabel) {
        lastStageLabel = label;
        stageLabelRef.current.textContent = label;
      }

      // Scrim dims frozen video backdrop smoothly during Stage B
      if (scrimRef.current) {
        const scrimAlpha =
          p <= VIDEO_STAGE_END
            ? 0
            : Math.min(0.78, ((p - VIDEO_STAGE_END) / 0.08) * 0.78);
        scrimRef.current.style.opacity = scrimAlpha.toFixed(3);
      }

      // Ingredient cards & counters
      product.ingredients.forEach((ing, idx) => {
        const card = cardRefs.current[idx];
        const [start, end] = INGREDIENT_WINDOWS[idx];
        const w = bandWeight(p, start, end, false);
        if (card) {
          card.style.opacity = w.toFixed(3);
          const t = Math.min(1, Math.max(0, (p - start) / (end - start)));
          const scale = reducedMotion ? 1 : 0.93 + 0.09 * t;
          card.style.transform = `translate3d(0, ${(1 - w) * 18}px, 0) scale(${scale.toFixed(4)})`;
          card.style.pointerEvents = w > 0.2 ? 'auto' : 'none';
        }

        const cEl = counterRefs.current[idx];
        if (cEl && typeof ing.numericTarget === 'number') {
          const t = Math.min(1, Math.max(0, (p - start) / ((end - start) * 0.55)));
          cEl.textContent = String(Math.round(ing.numericTarget * t));
        }

        const scEl = secondaryCounterRefs.current[idx];
        if (scEl && typeof ing.secondaryNumericTarget === 'number') {
          const t = Math.min(1, Math.max(0, (p - start) / ((end - start) * 0.55)));
          scEl.textContent = String(Math.round(ing.secondaryNumericTarget * t));
        }
      });

      // Nutrition Specification Panel (0.90 .. 1.00)
      if (specPanelRef.current) {
        const specW = bandWeight(p, SPEC_WINDOW[0], SPEC_WINDOW[1], true);
        specPanelRef.current.style.opacity = specW.toFixed(3);
        specPanelRef.current.style.transform = `translate3d(0, ${(1 - specW) * 20}px, 0)`;
        specPanelRef.current.style.pointerEvents = specW > 0.2 ? 'auto' : 'none';
      }
    };

    updateStoryVisuals(0);

    const st = ScrollTrigger.create({
      trigger: chapterEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onEnter: () => onEnterChapter(product.id),
      onEnterBack: () => onEnterChapter(product.id),
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        targetVideoProgress = Math.min(1, p / VIDEO_STAGE_END);
        if (!reducedMotion && shouldLoadVideo) {
          needsSeek = true;
          applySeekIfReady();
          if (needsSeek) scheduleSeek();
        }
        updateStoryVisuals(p);
      },
    });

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
  }, [product, shouldLoadVideo, reducedMotion, isLastChapter, onEnterChapter]);

  return (
    <section
      id={`chapter-${product.id}`}
      ref={chapterRef}
      className="product-story-chapter"
      style={
        {
          '--video-accent': product.accentColor,
          '--video-secondary': product.secondaryColor,
        } as React.CSSProperties
      }
      aria-label={`${product.name} cinematic story`}
    >
      <div className="cinematic-video-sticky">
        <div className="scrub-video-frame" data-video-id={product.id}>
          <video
            ref={videoRef}
            src={shouldLoadVideo ? product.videoSrc : undefined}
            poster={product.posterSrc}
            muted
            playsInline
            preload={shouldLoadVideo ? 'auto' : 'none'}
            disablePictureInPicture
            className="scrub-video-el"
          />
        </div>

        <div className="cinematic-video-vignette" aria-hidden="true" />
        <div ref={scrimRef} className="story-stage-scrim" aria-hidden="true" />

        <div className="cinematic-video-overlay">
          <div className="cinematic-video-header">
            <p className="story-kicker" style={{ color: product.accentColor }}>
              CHAPTER {product.chapterNumber} / {product.category}
            </p>
            <h2 className="cinematic-video-title">{product.name}</h2>
            <p className="cinematic-video-subtitle">{product.description}</p>
          </div>

          <IngredientReveal
            ingredients={product.ingredients}
            containerRef={ingredientStageRef}
            setCardRef={(idx) => (el) => {
              cardRefs.current[idx] = el;
            }}
            setCounterRef={(idx) => (el) => {
              counterRefs.current[idx] = el;
            }}
            setSecondaryCounterRef={(idx) => (el) => {
              secondaryCounterRefs.current[idx] = el;
            }}
          />

          <NutritionSpecification product={product} panelRef={specPanelRef} />

          <CinematicBrandSignature />

          <ProductStoryProgress
            products={allProducts}
            activeChapterId={activeChapterId}
            stageLabelRef={stageLabelRef}
            progressBarRef={progressBarRef}
            onSelectChapter={onSelectChapter}
          />
        </div>
      </div>
    </section>
  );
}

