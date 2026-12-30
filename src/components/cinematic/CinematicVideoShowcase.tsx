'use client';

import { useRef, useState } from 'react';
import { CINEMATIC_VIDEOS } from '@/config/cinematicVideos';
import { useExperienceStore } from '@/state/experienceStore';
import { ScrollScrubVideo } from './ScrollScrubVideo';

export function CinematicVideoShowcase() {
  const [activeId, setActiveId] = useState(CINEMATIC_VIDEOS[0].id);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const trackRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const activeVideo =
    CINEMATIC_VIDEOS.find((v) => v.id === activeId) ?? CINEMATIC_VIDEOS[0];

  const handleSelectVideo = (id: string) => {
    setActiveId(id);
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
    if (trackRef.current) {
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'instant' });
    }
  };

  return (
    <section
      id="cinematic-video-showcase"
      ref={trackRef}
      className="cinematic-video-track"
      style={
        {
          height: `${activeVideo.scrollTrackVh}vh`,
          '--video-accent': activeVideo.accentColor,
        } as React.CSSProperties
      }
      aria-label="Scroll-controlled cinematic product explosion"
    >
      <div className="cinematic-video-sticky">
        <ScrollScrubVideo
          videoId={activeVideo.id}
          src={activeVideo.videoSrc}
          poster={activeVideo.posterSrc}
          triggerRef={trackRef}
          reducedMotion={reducedMotion}
          progressBarRef={progressBarRef}
        />

        <div className="cinematic-video-vignette" aria-hidden="true" />

        <div className="cinematic-video-overlay">
          <div className="cinematic-video-header">
            <p className="story-kicker" style={{ color: activeVideo.accentColor }}>
              {activeVideo.indexLabel}
            </p>
            <h2 className="cinematic-video-title">{activeVideo.title}</h2>
            <p className="cinematic-video-subtitle">{activeVideo.subtitle}</p>
          </div>

          <div className="cinematic-video-bottom">
            <div className="cinematic-progress-track" aria-hidden="true">
              <div ref={progressBarRef} className="cinematic-progress-fill" />
            </div>

            <nav
              className="cinematic-video-switcher"
              aria-label="Select cinematic explosion sequence"
            >
              {CINEMATIC_VIDEOS.map((item, idx) => {
                const isActive = item.id === activeVideo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cinematic-video-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectVideo(item.id)}
                  >
                    <span
                      className="flavour-dot"
                      style={{ backgroundColor: item.accentColor }}
                    />
                    <span>
                      0{idx + 1}. {item.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

