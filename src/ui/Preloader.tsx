'use client';

import { useEffect, useState } from 'react';
import { getFlavourById } from '@/config/flavours';
import { useExperienceStore } from '@/state/experienceStore';

export function Preloader() {
  const activeFlavourId = useExperienceStore((s) => s.activeFlavourId);
  const assetStatus = useExperienceStore((s) => s.assetStatus);
  const assetErrorMessage = useExperienceStore((s) => s.assetErrorMessage);
  const loadingProgress = useExperienceStore((s) => s.loadingProgress);
  const triggerRetryLoad = useExperienceStore((s) => s.triggerRetryLoad);

  const [dismissed, setDismissed] = useState(false);
  const flavour = getFlavourById(activeFlavourId);

  // Smooth fade-out once assets are ready; reset if retry is triggered
  useEffect(() => {
    if (assetStatus === 'ready') {
      const timer = setTimeout(() => setDismissed(true), 420);
      return () => clearTimeout(timer);
    }
    setDismissed(false);
  }, [assetStatus]);

  // Safety timeout to prevent indefinite loading states on stalled networks
  useEffect(() => {
    if (assetStatus !== 'loading') return;
    const stallTimer = setTimeout(() => {
      if (useExperienceStore.getState().assetStatus === 'loading') {
        useExperienceStore
          .getState()
          .setAssetStatus(
            'error',
            'Asset loading timed out. Check network connection and retry.'
          );
      }
    }, 20000);
    return () => clearTimeout(stallTimer);
  }, [assetStatus]);

  if (dismissed) return null;

  const isError = assetStatus === 'error' || assetStatus === 'missing-glb';

  return (
    <div
      className={`preloader-overlay ${assetStatus === 'ready' ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      style={{ '--accent-primary': flavour.ui.primaryColor } as React.CSSProperties}
    >
      <div className="preloader-card">
        <p className="preloader-brand">MONSTER ENERGY • 3D EXPERIENCE</p>

        {isError ? (
          <>
            <p className="preloader-status">Unable to load 3D product assets</p>
            <p className="preloader-detail">{assetErrorMessage}</p>
            <button
              type="button"
              className="preloader-retry"
              onClick={triggerRetryLoad}
            >
              Retry Loading
            </button>
          </>
        ) : (
          <>
            <div className="preloader-bar-track" aria-hidden="true">
              <div
                className="preloader-bar-fill"
                style={{ width: `${Math.max(6, Math.round(loadingProgress))}%` }}
              />
            </div>
            <div className="preloader-meta">
              <span>Loading 3D Geometry &amp; PBR Maps</span>
              <span>{Math.round(loadingProgress)}%</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

