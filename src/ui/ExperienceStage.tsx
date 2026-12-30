'use client';

import { CinematicVideoShowcase } from '@/components/cinematic/CinematicVideoShowcase';
import { BrandNav } from './BrandNav';

export function ExperienceStage() {
  return (
    <>
      <BrandNav />
      <main>
        <CinematicVideoShowcase />
      </main>
    </>
  );
}
