'use client';

import type { ProductStoryConfig } from '@/config/products/schema';

export function ProductStoryProgress({
  products,
  activeChapterId,
  stageLabelRef,
  progressBarRef,
  onSelectChapter,
}: {
  products: ProductStoryConfig[];
  activeChapterId: string;
  stageLabelRef: React.RefObject<HTMLSpanElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onSelectChapter: (chapterId: string) => void;
}) {
  return (
    <div className="story-bottom-bar">
      <div className="story-stage-meta">
        <span ref={stageLabelRef} className="story-stage-label">
          01 — CINEMATIC REVEAL
        </span>
      </div>

      <div className="cinematic-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="cinematic-progress-fill" />
      </div>

      <nav className="cinematic-video-switcher" aria-label="Product chapters">
        {products.map((item) => {
          const isActive = item.id === activeChapterId;
          return (
            <button
              key={item.id}
              type="button"
              className={`cinematic-video-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectChapter(item.id)}
            >
              <span
                className="flavour-dot"
                style={{ backgroundColor: item.accentColor }}
              />
              <span>
                {item.chapterNumber}. {item.name}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

