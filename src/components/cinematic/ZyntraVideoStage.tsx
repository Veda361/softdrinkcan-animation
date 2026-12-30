'use client';

import type { ZyntraEditionConfig } from '@/config/zyntraEditions';
import {
  SpecialityAnnotation,
  type SpecialityAnnotationRefs,
} from './SpecialityAnnotation';

export function ZyntraVideoStage({
  edition,
  allEditions,
  activeEditionId,
  videoRef,
  finalHeroRef,
  progressBarRef,
  isMobile,
  setAnnotationRefs,
  onExploreClick,
  onSelectEdition,
}: {
  edition: ZyntraEditionConfig;
  allEditions: ZyntraEditionConfig[];
  activeEditionId: 'original' | 'blackout';
  videoRef: React.RefObject<HTMLVideoElement | null>;
  finalHeroRef: React.RefObject<HTMLDivElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  setAnnotationRefs: (index: number) => (refs: SpecialityAnnotationRefs) => void;
  onExploreClick: (targetId: string) => void;
  onSelectEdition: (editionId: 'original' | 'blackout') => void;
}) {
  return (
    <div className={`zyntra-hero-sticky is-${edition.id}`}>
      <div className="zyntra-ambient-backdrop" aria-hidden="true" />

      <div className="zyntra-edition-indicator" role="navigation" aria-label="Zyntra Editions">
        {allEditions.map((ed) => {
          const isActive = ed.id === activeEditionId;
          return (
            <button
              key={ed.id}
              type="button"
              className={`zyntra-edition-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectEdition(ed.id)}
            >
              {ed.numberLabel}
            </button>
          );
        })}
      </div>

      <div className="zyntra-video-stage-box">
        <video
          ref={videoRef}
          src={edition.videoSrc}
          poster={edition.posterSrc}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className="zyntra-video-el"
        />

        <div className="zyntra-annotations-layer">
          {edition.specialities.map((spec, idx) => (
            <SpecialityAnnotation
              key={spec.id}
              spec={spec}
              editionId={edition.id}
              isMobile={isMobile}
              setRefs={setAnnotationRefs(idx)}
            />
          ))}
        </div>
      </div>

      <div className="zyntra-vignette" aria-hidden="true" />

      <div ref={finalHeroRef} className="zyntra-final-hero" style={{ opacity: 0 }}>
        <p className="zyntra-final-kicker">{edition.finalHero.kicker}</p>
        <h1 className="zyntra-final-heading">{edition.finalHero.heading}</h1>
        <p className="zyntra-final-sub">{edition.finalHero.subhead}</p>
        <button
          type="button"
          className="zyntra-explore-cta"
          onClick={() => onExploreClick(edition.finalHero.ctaTargetId)}
        >
          {edition.finalHero.ctaLabel}
        </button>
      </div>

      <div className="zyntra-scroll-hint">
        <span className="zyntra-scroll-hint-text">
          {edition.numberLabel} — SCROLL TO FRACTURE
        </span>
        <div className="zyntra-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="zyntra-progress-fill" />
        </div>
      </div>
    </div>
  );
}
