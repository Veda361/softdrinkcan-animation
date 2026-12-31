'use client';

import { LenisScrollProvider } from '@/components/cinematic/LenisScrollProvider';
import { ZyntraHero } from '@/components/cinematic/ZyntraHero';
import { BrandNav } from './BrandNav';

export function ExperienceStage() {
  return (
    <LenisScrollProvider>
      <BrandNav />
      <main>
        <ZyntraHero />
      </main>
    </LenisScrollProvider>
  );
}
