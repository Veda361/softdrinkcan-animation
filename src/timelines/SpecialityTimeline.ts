export interface SpecialityFrameState {
  opacity: number;
  drawProgress: number;
  translateY: number;
  markerScale: number;
}

/**
 * Computes reversible opacity, SVG pointer stroke draw progress, and
 * directional label offset for a speciality annotation given unified
 * hero scroll progress (0..1).
 */
export function evaluateSpecialityState(
  progress: number,
  start: number,
  end: number,
  reducedMotion: boolean
): SpecialityFrameState {
  if (progress < start || progress > end) {
    return {
      opacity: 0,
      drawProgress: 0,
      translateY: 10,
      markerScale: 0.6,
    };
  }

  const span = Math.max(0.001, end - start);
  const t = Math.min(1, Math.max(0, (progress - start) / span));

  const fadeIn = Math.min(1, t / 0.2);
  const fadeOut = Math.min(1, (1 - t) / 0.18);
  const opacity = Math.min(fadeIn, fadeOut);

  const drawProgress = reducedMotion ? 1 : Math.min(1, t / 0.35);
  const translateY = reducedMotion ? 0 : (1 - fadeIn) * 12 - (1 - fadeOut) * 8;
  const markerScale = reducedMotion ? 1 : 0.75 + 0.25 * fadeIn;

  return {
    opacity,
    drawProgress,
    translateY,
    markerScale,
  };
}

