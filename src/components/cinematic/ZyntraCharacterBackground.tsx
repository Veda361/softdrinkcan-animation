'use client';

import type { ZyntraCharacterAsset } from '@/config/zyntraCharacterAssets';

export function ZyntraCharacterBackground({
  asset,
  isMobile,
}: {
  asset: ZyntraCharacterAsset;
  isMobile: boolean;
}) {
  const effectiveOpacity = isMobile ? Math.max(0.24, asset.opacity - 0.14) : asset.opacity;
  const effectiveBlur = isMobile ? Math.max(4, asset.blurPx - 2) : asset.blurPx;

  return (
    <div
      className={`zyntra-character-bg is-${asset.editionId} ${
        asset.hasLightBorderMask ? 'has-tight-mask' : ''
      }`}
      aria-hidden="true"
    >
      <img
        src={asset.imageSrc}
        alt=""
        className="zyntra-character-img"
        style={{
          opacity: effectiveOpacity,
          filter: `blur(${effectiveBlur}px)`,
          objectPosition: asset.position,
        }}
      />
      <div className="zyntra-character-scrim" />
    </div>
  );
}

