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
  qualityTier: QualityTier;
  reducedMotion: boolean;
  assetStatus: 'loading' | 'ready' | 'missing-glb' | 'error';
  assetErrorMessage: string | null;
  renderStats: { calls: number; triangles: number; textures: number };

  selectFlavour: (id: string) => void;
  commitPendingFlavour: () => void;
  setTransitionPhase: (phase: TransitionPhase) => void;
  setCameraPreset: (preset: CameraPreset) => void;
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
  cameraPreset: 'front',
  qualityTier: 'high',
  reducedMotion: false,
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
  setCameraPreset: (cameraPreset) => set({ cameraPreset }),
  setQualityTier: (qualityTier) => set({ qualityTier }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setAssetStatus: (assetStatus, assetErrorMessage = null) =>
    set({ assetStatus, assetErrorMessage }),
  setRenderStats: (renderStats) => set({ renderStats }),

  getActiveFlavour: () => getFlavourById(get().activeFlavourId),
}));

