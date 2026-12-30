import { create } from 'zustand';
import { DEFAULT_FLAVOUR_ID, FLAVOURS, getFlavourById } from '@/config/flavours';
import type { FlavourConfig } from '@/config/flavours/schema';

export type QualityTier = 'high' | 'medium' | 'low';
export type TransitionPhase = 'idle' | 'exiting' | 'entering';
export type CameraPreset = 'front' | 'three-quarter' | 'side' | 'back' | 'macro';
export type InteractionMode = 'scroll' | 'manual' | 'edition';

interface ExperienceState {
  activeFlavourId: string;
  pendingFlavourId: string | null;
  transitionPhase: TransitionPhase;
  interactionMode: InteractionMode;
  cameraPreset: CameraPreset;
  activeHotspotId: string | null;
  selectedComponentName: string | null;
  qualityTier: QualityTier;
  reducedMotion: boolean;
  openingPlayed: boolean;
  pullTabSignal: number;
  resetViewSignal: number;
  retryLoadSignal: number;
  assemblySignal: number;
  isAssemblyActive: boolean;
  activeChapter: number;
  loadingProgress: number;
  assetStatus: 'loading' | 'ready' | 'missing-glb' | 'error';
  assetErrorMessage: string | null;
  renderStats: { calls: number; triangles: number; textures: number };

  selectFlavour: (id: string) => void;
  nextFlavour: () => void;
  prevFlavour: () => void;
  commitPendingFlavour: () => void;
  setTransitionPhase: (phase: TransitionPhase) => void;
  setInteractionMode: (mode: InteractionMode) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  selectHotspot: (id: string | null) => void;
  selectComponent: (meshName: string | null) => void;
  exitInspection: () => void;
  setOpeningPlayed: (played: boolean) => void;
  triggerPullTab: () => void;
  triggerResetView: () => void;
  triggerRetryLoad: () => void;
  triggerAssembly: () => void;
  setIsAssemblyActive: (active: boolean) => void;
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
  interactionMode: 'scroll',
  cameraPreset: 'three-quarter',
  activeHotspotId: null,
  selectedComponentName: null,
  qualityTier: 'high',
  reducedMotion: false,
  openingPlayed: false,
  pullTabSignal: 0,
  resetViewSignal: 0,
  retryLoadSignal: 0,
  assemblySignal: 0,
  isAssemblyActive: false,
  activeChapter: 0,
  loadingProgress: 0,
  assetStatus: 'loading',
  assetErrorMessage: null,
  renderStats: { calls: 0, triangles: 0, textures: 0 },

  selectFlavour: (id) => {
    const { activeFlavourId, transitionPhase } = get();
    if (id === activeFlavourId || transitionPhase === 'exiting') return;
    set({
      pendingFlavourId: id,
      transitionPhase: 'exiting',
      interactionMode: 'edition',
    });
  },

  nextFlavour: () => {
    const { activeFlavourId, selectFlavour } = get();
    const idx = FLAVOURS.findIndex((f) => f.id === activeFlavourId);
    const next = FLAVOURS[(idx + 1) % FLAVOURS.length];
    if (next) selectFlavour(next.id);
  },

  prevFlavour: () => {
    const { activeFlavourId, selectFlavour } = get();
    const idx = FLAVOURS.findIndex((f) => f.id === activeFlavourId);
    const prev = FLAVOURS[(idx - 1 + FLAVOURS.length) % FLAVOURS.length];
    if (prev) selectFlavour(prev.id);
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
  setInteractionMode: (interactionMode) => set({ interactionMode }),
  setCameraPreset: (cameraPreset) =>
    set({
      cameraPreset,
      activeHotspotId: null,
      selectedComponentName: null,
      interactionMode: 'manual',
    }),
  selectHotspot: (activeHotspotId) =>
    set({
      activeHotspotId,
      selectedComponentName: null,
      interactionMode: activeHotspotId ? 'manual' : 'scroll',
    }),
  selectComponent: (selectedComponentName) =>
    set({
      selectedComponentName,
      activeHotspotId: null,
      interactionMode: selectedComponentName ? 'manual' : 'scroll',
    }),
  exitInspection: () =>
    set({
      selectedComponentName: null,
      activeHotspotId: null,
      interactionMode: 'scroll',
    }),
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
  triggerAssembly: () =>
    set((s) => ({
      activeHotspotId: null,
      assemblySignal: s.assemblySignal + 1,
    })),
  setIsAssemblyActive: (isAssemblyActive) => set({ isAssemblyActive }),
  setActiveChapter: (activeChapter) => set({ activeChapter }),
  setLoadingProgress: (loadingProgress) => set({ loadingProgress }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setAssetStatus: (assetStatus, assetErrorMessage = null) =>
    set({ assetStatus, assetErrorMessage }),
  setRenderStats: (renderStats) => set({ renderStats }),

  getActiveFlavour: () => getFlavourById(get().activeFlavourId),
}));

