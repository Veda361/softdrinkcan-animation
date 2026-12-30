'use client';

import { useEffect } from 'react';
import { FLAVOURS, getFlavourById } from '@/config/flavours';
import { getHotspotById } from '@/config/hotspots';
import { useExperienceStore, type CameraPreset } from '@/state/experienceStore';

const CAMERA_PRESETS: Array<{ id: CameraPreset; label: string }> = [
  { id: 'front', label: 'Front' },
  { id: 'three-quarter', label: '3/4' },
  { id: 'side', label: 'Side' },
  { id: 'macro', label: 'Macro' },
];

const CHAPTER_LABELS = [
  '01 Reveal',
  '02 Claw Detail',
  '03 Aluminium & Mist',
  '04 360° Showcase',
  '05 Flavour World',
  '06 Hero Finish',
];

export function ExperienceHUD() {
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const transitionPhase = useExperienceStore((s) => s.transitionPhase);
  const cameraPreset = useExperienceStore((s) => s.cameraPreset);
  const activeHotspotId = useExperienceStore((s) => s.activeHotspotId);
  const activeChapter = useExperienceStore((s) => s.activeChapter);
  const qualityTier = useExperienceStore((s) => s.qualityTier);
  const assetStatus = useExperienceStore((s) => s.assetStatus);
  const renderStats = useExperienceStore((s) => s.renderStats);
  const selectFlavour = useExperienceStore((s) => s.selectFlavour);
  const setCameraPreset = useExperienceStore((s) => s.setCameraPreset);
  const selectHotspot = useExperienceStore((s) => s.selectHotspot);
  const triggerPullTab = useExperienceStore((s) => s.triggerPullTab);
  const triggerResetView = useExperienceStore((s) => s.triggerResetView);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);

  const flavour = getFlavourById(activeFlavourId);
  const activeHotspot = getHotspotById(activeHotspotId);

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
      <header className="hud-header">
        <div className="brand-mark">
          <span className="brand-title">MONSTER ENERGY</span>
          <span className="brand-badge">{flavour.ui.badgeText}</span>
        </div>
        <div className="engine-telemetry" aria-label="Render status">
          <span>QUALITY: {qualityTier.toUpperCase()}</span>
          <span>ASSET: {assetStatus.toUpperCase()}</span>
          <span>CALLS: {renderStats.calls}</span>
          <span>TRIS: {renderStats.triangles}</span>
          <span>TEX: {renderStats.textures}</span>
        </div>
      </header>

      <main className="hud-main">
        <section className="hero-copy">
          {flavour.edition ? (
            <p className="hero-edition">{flavour.edition}</p>
          ) : null}
          <h1 className="hero-title">{flavour.name}</h1>
          <p className="hero-tagline">{flavour.tagline}</p>

          <dl className="nutrition-grid">
            {flavour.ui.nutritionHighlights.map((item) => (
              <div key={item.label} className="nutrition-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          {assetStatus === 'missing-glb' ? (
            <div className="asset-notice" role="status">
              <strong>Blender GLB not yet exported:</strong>{' '}
              <code>{flavour.assets.canGlb}</code>
              <p>
                Place the Blender-exported <code>.glb</code> in{' '}
                <code>public/models/</code> per{' '}
                <code>docs/BLENDER_ASSET_PIPELINE.md</code>.
              </p>
            </div>
          ) : null}
        </section>

        {activeHotspot ? (
          <aside className="hotspot-card" aria-label="Component inspection">
            <div className="hotspot-card-header">
              <span className="hotspot-badge">{activeHotspot.componentName}</span>
              <button
                type="button"
                className="hotspot-close"
                aria-label="Close component inspection"
                onClick={() => selectHotspot(null)}
              >
                Close
              </button>
            </div>
            <h2 className="hotspot-title">{activeHotspot.label}</h2>
            <p className="hotspot-summary">{activeHotspot.summary}</p>
            <p className="hotspot-spec">{activeHotspot.specDetail}</p>
            {activeHotspot.id === 'pull-tab' ? (
              <button
                type="button"
                className="hotspot-action"
                onClick={triggerPullTab}
              >
                Actuate Pull Tab
              </button>
            ) : null}
          </aside>
        ) : null}
      </main>

      <footer className="hud-footer">
        <div className="chapter-indicator" aria-label="Story chapter">
          {CHAPTER_LABELS[activeChapter] ?? CHAPTER_LABELS[0]}
        </div>
        <div className="camera-switcher" role="group" aria-label="Camera angle and interaction">
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`camera-pill ${cameraPreset === preset.id ? 'is-active' : ''}`}
              onClick={() => setCameraPreset(preset.id)}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            className="camera-pill"
            onClick={triggerPullTab}
          >
            Pull Tab
          </button>
          <button
            type="button"
            className="camera-pill"
            onClick={triggerResetView}
          >
            Reset View
          </button>
        </div>
        <nav className="flavour-switcher" aria-label="Select flavour">
          {FLAVOURS.map((item) => {
            const isActive = item.id === activeFlavourId;
            return (
              <button
                key={item.id}
                type="button"
                className={`flavour-pill ${isActive ? 'is-active' : ''}`}
                disabled={transitionPhase !== 'idle'}
                onClick={() => selectFlavour(item.id)}
                style={
                  isActive
                    ? { borderColor: item.ui.primaryColor }
                    : undefined
                }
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

