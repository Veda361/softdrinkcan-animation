import { create } from 'zustand';

interface ExperienceState {
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  reducedMotion: false,
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
}));
