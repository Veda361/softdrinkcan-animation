'use client';

import dynamic from 'next/dynamic';
import { BrandNav } from './BrandNav';
import { ExperienceHUD } from './ExperienceHUD';
import { Preloader } from './Preloader';
import { ScrollStorySections } from './ScrollStorySections';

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
      <BrandNav />
      <div className="stage-shell">
        <div className="canvas-layer">
          <ExperienceCanvas />
        </div>
        <ExperienceHUD />
        <Preloader />
      </div>
      <ScrollStorySections />
    </>
  );
}
