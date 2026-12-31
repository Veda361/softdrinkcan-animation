'use client';

import { ZYNTRA_CHARACTER_ASSETS } from '@/config/zyntraCharacterAssets';
import type { ZyntraEditionConfig } from '@/config/zyntraEditions';
import {
  SpecialityAnnotation,
  type SpecialityAnnotationRefs,
} from './SpecialityAnnotation';
import { ThreadrushCan3D } from './ThreadrushCan3D';
import { ZyntraCharacterBackground } from './ZyntraCharacterBackground';

export function ZyntraVideoStage({
  edition,
  allEditions,
  activeEditionId,
  videoRef,
  finalHeroRef,
  can3DRef,
  isMobile,
  isActive,
  isCan3DVisible,
  videoStatus,
  setAnnotationRefs,
  onExploreClick,
  onSelectEdition,
}: {
  edition: ZyntraEditionConfig;
  allEditions: ZyntraEditionConfig[];
  activeEditionId: 'original' | 'blackout' | 'threadrush';
  videoRef: React.RefObject<HTMLVideoElement | null>;
  finalHeroRef: React.RefObject<HTMLDivElement | null>;
  can3DRef: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  isActive: boolean;
  isCan3DVisible: boolean;
  videoStatus: 'loading' | 'ready' | 'stalled' | 'error';
  setAnnotationRefs: (index: number) => (refs: SpecialityAnnotationRefs) => void;
  onExploreClick: (targetId: string) => void;
  onSelectEdition: (editionId: 'original' | 'blackout' | 'threadrush') => void;
}) {
  const characterAsset = ZYNTRA_CHARACTER_ASSETS[edition.id];

  return (
    <div className={`zyntra-hero-sticky is-${edition.id}`}>
      <div className="zyntra-ambient-backdrop" aria-hidden="true" />

      <ZyntraCharacterBackground asset={characterAsset} isMobile={isMobile} />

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
          preload={isActive ? 'auto' : 'metadata'}
          disablePictureInPicture
          className="zyntra-video-el"
        />

        {videoStatus === 'stalled' ? (
          <div className="zyntra-video-status" role="status">
            Buffering high-definition frames…
          </div>
        ) : null}
        {videoStatus === 'error' ? (
          <div className="zyntra-video-status" role="alert">
            Video playback unavailable — showing edition poster.
          </div>
        ) : null}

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

      {edition.id === 'threadrush' && isActive ? (
        <ThreadrushCan3D containerRef={can3DRef} isActive={isActive} isVisible={isCan3DVisible} />
      ) : null}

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

      <div className="zyntra-bottom-right-brand" aria-hidden="true">
        <span className="zyntra-br-line" />
        <span className="zyntra-br-name">{characterAsset.bottomRightLabel}</span>
        <span className="zyntra-br-sub">{characterAsset.bottomRightSub}</span>
      </div>
    </div>
  );
}
