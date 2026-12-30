import { create } from 'zustand';
import { DEFAULT_FLAVOUR_ID, getFlavourById } from '@/config/flavours';
import type { FlavourConfig } from '@/config/flavours/schema';

export type QualityTier = 'high' | 'medium' | 'low';
export type TransitionPhase = 'idle' | 'exiting' | 'entering';
export type CameraPreset = 'front' | 'three-quarter' | 'side' | 'macro';

interface ExperienceState {
  activeFlavourId: string;
  pendingFlavourId: string | null;
  transitionPhase: TransitionPhase;
  cameraPreset: CameraPreset;
  activeHotspotId: string | null;
  qualityTier: QualityTier;
  reducedMotion: boolean;
  openingPlayed: boolean;
  pullTabSignal: number;
  resetViewSignal: number;
  retryLoadSignal: number;
  activeChapter: number;
  loadingProgress: number;
  assetStatus: 'loading' | 'ready' | 'missing-glb' | 'error';
  assetErrorMessage: string | null;
  renderStats: { calls: number; triangles: number; textures: number };

  selectFlavour: (id: string) => void;
  commitPendingFlavour: () => void;
  setTransitionPhase: (phase: TransitionPhase) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  selectHotspot: (id: string | null) => void;
  setOpeningPlayed: (played: boolean) => void;
  triggerPullTab: () => void;
  triggerResetView: () => void;
  triggerRetryLoad: () => void;
  setActiveChapter: (chapter: number) => void;
  setLoadingProgress: (progress: number) => void;
  setQualityTier: (tier: QualityTier) => void;
  setReducedMotion: (reduced: boolean) => void;
  setAssetStatus: (
    status: ExperienceState['assetStatus'],
    message?: string | null
  ) => void;
  setRenderStats: (stats: { calls: number; triangles: number; textures: number }) => void;
  getActiveFlavour: () => FlavourConfig;
}

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  activeFlavourId: DEFAULT_FLAVOUR_ID,
  pendingFlavourId: null,
  transitionPhase: 'idle',
  cameraPreset: 'three-quarter',
  activeHotspotId: null,
  qualityTier: 'high',
  reducedMotion: false,
  openingPlayed: false,
  pullTabSignal: 0,
  resetViewSignal: 0,
  retryLoadSignal: 0,
  activeChapter: 0,
  loadingProgress: 0,
  assetStatus: 'loading',
  assetErrorMessage: null,
  renderStats: { calls: 0, triangles: 0, textures: 0 },

  selectFlavour: (id) => {
    const { activeFlavourId, transitionPhase } = get();
    if (id === activeFlavourId || transitionPhase === 'exiting') return;
    set({ pendingFlavourId: id, transitionPhase: 'exiting' });
  },

  commitPendingFlavour: () => {
    const { pendingFlavourId } = get();
    if (!pendingFlavourId) return;
    set({
      activeFlavourId: pendingFlavourId,
      pendingFlavourId: null,
      transitionPhase: 'entering',
      assetStatus: 'loading',
      assetErrorMessage: null,
    });
  },

  setTransitionPhase: (phase) => set({ transitionPhase: phase }),
  setCameraPreset: (cameraPreset) => set({ cameraPreset, activeHotspotId: null }),
  selectHotspot: (activeHotspotId) => set({ activeHotspotId }),
  setOpeningPlayed: (openingPlayed) => set({ openingPlayed }),
  triggerPullTab: () => set((s) => ({ pullTabSignal: s.pullTabSignal + 1 })),
  triggerResetView: () =>
    set((s) => ({
      cameraPreset: 'three-quarter',
      activeHotspotId: null,
      resetViewSignal: s.resetViewSignal + 1,
    })),
  triggerRetryLoad: () =>
    set((s) => ({
      assetStatus: 'loading',
      assetErrorMessage: null,
      loadingProgress: 0,
      retryLoadSignal: s.retryLoadSignal + 1,
    })),
  setActiveChapter: (activeChapter) => set({ activeChapter }),
  setLoadingProgress: (loadingProgress) => set({ loadingProgress }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setAssetStatus: (assetStatus, assetErrorMessage = null) =>
    set({ assetStatus, assetErrorMessage }),
  setRenderStats: (renderStats) => set({ renderStats }),

  getActiveFlavour: () => getFlavourById(get().activeFlavourId),
}));

