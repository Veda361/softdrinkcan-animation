'use client';

import { useCallback, useState } from 'react';
import { PRODUCT_STORIES } from '@/config/products/products';
import { useExperienceStore } from '@/state/experienceStore';
import { ProductStoryChapter } from './ProductStoryChapter';

export function CinematicVideoShowcase() {
  const [activeChapterId, setActiveChapterId] = useState(PRODUCT_STORIES[0].id);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  const activeIndex = Math.max(
    0,
    PRODUCT_STORIES.findIndex((p) => p.id === activeChapterId)
  );

  const handleSelectChapter = useCallback((chapterId: string) => {
    setActiveChapterId(chapterId);
    const el = document.getElementById(`chapter-${chapterId}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'instant' });
    }
  }, []);

  return (
    <div id="cinematic-video-showcase" className="story-chapters-container">
      {PRODUCT_STORIES.map((product, idx) => (
        <ProductStoryChapter
          key={product.id}
          product={product}
          allProducts={PRODUCT_STORIES}
          activeChapterId={activeChapterId}
          shouldLoadVideo={Math.abs(idx - activeIndex) <= 1}
          reducedMotion={reducedMotion}
          isLastChapter={idx === PRODUCT_STORIES.length - 1}
          onEnterChapter={setActiveChapterId}
          onSelectChapter={handleSelectChapter}
        />
      ))}
    </div>
  );
}
