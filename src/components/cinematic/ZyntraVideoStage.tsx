'use client';

import type { ZyntraProductConfig } from '@/config/zyntraProductConfig';
import {
  SpecialityAnnotation,
  type SpecialityAnnotationRefs,
} from './SpecialityAnnotation';

export function ZyntraVideoStage({
  config,
  videoRef,
  finalHeroRef,
  progressBarRef,
  isMobile,
  setAnnotationRefs,
  onExploreClick,
}: {
  config: ZyntraProductConfig;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  finalHeroRef: React.RefObject<HTMLDivElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  setAnnotationRefs: (index: number) => (refs: SpecialityAnnotationRefs) => void;
  onExploreClick: () => void;
}) {
  return (
    <div className="zyntra-hero-sticky">
      <div className="zyntra-ambient-backdrop" aria-hidden="true" />

      <div className="zyntra-video-stage-box">
        <video
          ref={videoRef}
          src={config.videoSrc}
          poster={config.posterSrc}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className="zyntra-video-el"
        />

        <div className="zyntra-annotations-layer">
          {config.specialities.map((spec, idx) => (
            <SpecialityAnnotation
              key={spec.id}
              spec={spec}
              isMobile={isMobile}
              setRefs={setAnnotationRefs(idx)}
            />
          ))}
        </div>
      </div>

      <div className="zyntra-vignette" aria-hidden="true" />

      <div ref={finalHeroRef} className="zyntra-final-hero" style={{ opacity: 0 }}>
        <p className="zyntra-final-kicker">{config.finalHero.kicker}</p>
        <h1 className="zyntra-final-heading">{config.finalHero.heading}</h1>
        <p className="zyntra-final-sub">{config.subtitle}</p>
        <button
          type="button"
          className="zyntra-explore-cta"
          onClick={onExploreClick}
        >
          {config.finalHero.ctaLabel}
        </button>
      </div>

      <div className="zyntra-scroll-hint">
        <span className="zyntra-scroll-hint-text">SCROLL TO FRACTURE</span>
        <div className="zyntra-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="zyntra-progress-fill" />
        </div>
      </div>
    </div>
  );
}

