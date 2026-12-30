'use client';

import dynamic from 'next/dynamic';
import { ExperienceHUD } from './ExperienceHUD';
import { Preloader } from './Preloader';

const ExperienceCanvas = dynamic(
  () => import('@/engine/ExperienceCanvas').then((m) => m.ExperienceCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="canvas-loading" aria-busy="true">
        <span>Initializing 3D Stage…</span>
      </div>
    ),
  }
);

export function ExperienceStage() {
  return (
    <>
      <div className="stage-shell">
        <div className="canvas-layer">
          <ExperienceCanvas />
        </div>
        <ExperienceHUD />
        <Preloader />
      </div>
      {/* ScrollTrigger 6-chapter storytelling track */}
      <div id="scroll-story-track" className="scroll-story-track" aria-hidden="true" />
    </>
  );
}
