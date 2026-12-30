'use client';

import { Html } from '@react-three/drei';
import { PRODUCT_HOTSPOTS } from '@/config/hotspots';
import { useExperienceStore } from '@/state/experienceStore';
import { emitSoundCue } from '@/engine/soundHooks';

export function HotspotMarkers() {
  const activeHotspotId = useExperienceStore((s) => s.activeHotspotId);
  const openingPlayed = useExperienceStore((s) => s.openingPlayed);
  const selectHotspot = useExperienceStore((s) => s.selectHotspot);

  if (!openingPlayed) return null;

  return (
    <group name="Hotspot_Markers">
      {PRODUCT_HOTSPOTS.map((spot, idx) => {
        const isActive = spot.id === activeHotspotId;
        return (
          <Html
            key={spot.id}
            position={spot.position}
            center
            distanceFactor={0.42}
            zIndexRange={[10, 0]}
          >
            <button
              type="button"
              className={`hotspot-pin ${isActive ? 'is-active' : ''}`}
              aria-label={`Inspect ${spot.label}`}
              aria-pressed={isActive}
              onClick={(e) => {
                e.stopPropagation();
                emitSoundCue('hotspot-select');
                selectHotspot(isActive ? null : spot.id);
              }}
            >
              <span className="hotspot-pulse" aria-hidden="true" />
              <span className="hotspot-index">{idx + 1}</span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}

