'use client';

import { CinematicVideoShowcase } from '@/components/cinematic/CinematicVideoShowcase';
import { ZyntraHero } from '@/components/cinematic/ZyntraHero';
import { BrandNav } from './BrandNav';

export function ExperienceStage() {
  return (
    <>
      <BrandNav />
      <main>
        <ZyntraHero />
        <CinematicVideoShowcase />
      </main>
    </>
  );
}
