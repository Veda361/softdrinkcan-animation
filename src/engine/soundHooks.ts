/**
 * Optional, zero-dependency sound cue bus prepared for future user-initiated
 * Web Audio / sound design integration. Respects browser autoplay rules by
 * never creating an AudioContext or playing sound unless explicitly subscribed.
 */
export type SoundCueType =
  | 'reveal-impact'
  | 'flavour-switch'
  | 'pull-tab'
  | 'hotspot-select'
  | 'assembly-toggle';

type SoundCueListener = (cue: SoundCueType) => void;

const listeners = new Set<SoundCueListener>();

export function subscribeSoundCues(listener: SoundCueListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitSoundCue(cue: SoundCueType): void {
  if (listeners.size === 0) return;
  listeners.forEach((fn) => fn(cue));
}

