'use client';

import { useEffect } from 'react';
import { FLAVOURS, getFlavourById } from '@/config/flavours';
import { useExperienceStore } from '@/state/experienceStore';

export function ExperienceHUD() {
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const transitionPhase = useExperienceStore((s) => s.transitionPhase);
  const assetStatus = useExperienceStore((s) => s.assetStatus);
  const selectFlavour = useExperienceStore((s) => s.selectFlavour);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);

  const editionIdx = Math.max(
    0,
    FLAVOURS.findIndex((f) => f.id === activeFlavourId)
  );
  const flavour = getFlavourById(activeFlavourId);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [setReducedMotion]);

  return (
    <div
      className="hud-root"
      style={
        {
          '--accent-primary': flavour.ui.primaryColor,
          '--accent-secondary': flavour.ui.secondaryColor,
          '--text-primary': flavour.ui.textColor,
        } as React.CSSProperties
      }
    >
      <div className="hud-top-spacer" aria-hidden="true" />

      {/* Single-source-of-truth editorial block synced directly to activeFlavourId */}
      <main className="hud-main">
        <section
          key={activeFlavourId}
          className="editorial-edition-panel"
          aria-live="polite"
        >
          <p className="story-kicker">
            EDITION 0{editionIdx + 1} / {flavour.ui.badgeText}
          </p>
          <h1 className="story-headline">{flavour.name}</h1>
          <p className="story-body">{flavour.tagline}</p>
        </section>

        {assetStatus === 'missing-glb' ? (
          <div className="asset-notice" role="status">
            <strong>Blender GLB not yet exported:</strong>{' '}
            <code>{flavour.assets.canGlb}</code>
          </div>
        ) : null}
      </main>

      <footer className="hud-footer">
        <nav className="flavour-switcher" aria-label="Select edition">
          {FLAVOURS.map((item) => {
            const isActive = item.id === activeFlavourId;
            return (
              <button
                key={item.id}
                type="button"
                className={`flavour-pill ${isActive ? 'is-active' : ''}`}
                disabled={transitionPhase !== 'idle'}
                onClick={() => selectFlavour(item.id)}
              >
                <span
                  className="flavour-dot"
                  style={{ backgroundColor: item.ui.primaryColor }}
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
