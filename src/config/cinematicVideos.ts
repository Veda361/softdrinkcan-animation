export interface CinematicVideoSpec {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  accentColor: string;
  videoSrc: string;
  posterSrc: string;
  originalFilename: string;
  durationSeconds: number;
  resolution: string;
  fps: number;
  scrollTrackVh: number;
}

export const CINEMATIC_VIDEOS: CinematicVideoSpec[] = [
  {
    id: 'violet-fracture-explosion',
    indexLabel: '01 / FRACTURE & CROWN',
    title: 'Violet Fracture Eruption',
    subtitle:
      'Orbital violet energy ignites a central Y-fracture before an organic splash crown erupts from the split aluminium.',
    accentColor: '#a855f7',
    videoSrc: '/cinematic-videos/violet-fracture-explosion.mp4',
    posterSrc: '/cinematic-videos/violet-fracture-explosion-poster.jpg',
    originalFilename: 'Beverage_can_fracture_liquid_exp…_1df6d15e.mp4',
    durationSeconds: 4.0,
    resolution: '1280×720',
    fps: 24,
    scrollTrackVh: 380,
  },
  {
    id: 'zero-ultra-amber-burst',
    indexLabel: '02 / ULTRA AMBER SURGE',
    title: 'Zero Ultra Amber Burst',
    subtitle:
      'Swirling golden energy ribbons fracture the brushed silver shell into a luminous V-split liquid core.',
    accentColor: '#f59e0b',
    videoSrc: '/cinematic-videos/zero-ultra-amber-burst.mp4',
    posterSrc: '/cinematic-videos/zero-ultra-amber-burst-poster.jpg',
    originalFilename: 'Beverage_commercial_with_energy_…_312ba0d2.mp4',
    durationSeconds: 4.0,
    resolution: '1280×720',
    fps: 24,
    scrollTrackVh: 380,
  },
  {
    id: 'pandora-can-split',
    indexLabel: '03 / DEEP TORN SPLIT',
    title: 'Pandora Can Split',
    subtitle:
      'Deliberate 8-second slow-motion aluminium tearing, exposing inner metal thickness and a suspended splash crown.',
    accentColor: '#818cf8',
    videoSrc: '/cinematic-videos/pandora-can-split.mp4',
    posterSrc: '/cinematic-videos/pandora-can-split-poster.jpg',
    originalFilename: 'Energy_drink_can_splitting_open_91ae63b5.mp4',
    durationSeconds: 8.0,
    resolution: '1280×720',
    fps: 24,
    scrollTrackVh: 520,
  },
  {
    id: 'gojo-violet-eruption',
    indexLabel: '04 / SHOCKWAVE ERUPTION',
    title: 'Gojo Violet Eruption',
    subtitle:
      'Electric violet shockwave pulse splits the can vertically into a dense translucent splash.',
    accentColor: '#8b5cf6',
    videoSrc: '/cinematic-videos/gojo-violet-eruption.mp4',
    posterSrc: '/cinematic-videos/gojo-violet-eruption-poster.jpg',
    originalFilename: 'Monster_energy_can_explosion_03740428.mp4',
    durationSeconds: 4.0,
    resolution: '1280×720',
    fps: 24,
    scrollTrackVh: 380,
  },
];

