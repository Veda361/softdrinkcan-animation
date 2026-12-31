'use client';

import type { EditionSpecialitySpec } from '@/config/zyntraEditions';

export interface SpecialityAnnotationRefs {
  root: HTMLDivElement | null;
  line: SVGPolylineElement | null;
  marker: HTMLDivElement | null;
  label: HTMLDivElement | null;
}

export function SpecialityAnnotation({
  spec,
  editionId,
  isMobile,
  setRefs,
}: {
  spec: EditionSpecialitySpec;
  editionId: 'original' | 'blackout' | 'threadrush';
  isMobile: boolean;
  setRefs: (refs: SpecialityAnnotationRefs) => void;
}) {
  const lp = isMobile ? spec.mobileLabelPos : spec.labelPos;
  const elbowX = lp.x < spec.targetPos.x ? lp.x + 12 : lp.x - 4;
  const points = `${spec.targetPos.x},${spec.targetPos.y} ${elbowX},${lp.y + 4} ${lp.x + 4},${lp.y + 4}`;

  let rootEl: HTMLDivElement | null = null;
  let lineEl: SVGPolylineElement | null = null;
  let markerEl: HTMLDivElement | null = null;
  let labelEl: HTMLDivElement | null = null;

  const sync = () => {
    setRefs({
      root: rootEl,
      line: lineEl,
      marker: markerEl,
      label: labelEl,
    });
  };

  return (
    <div
      ref={(el) => {
        rootEl = el;
        sync();
      }}
      className={`speciality-annotation is-${editionId}`}
      data-speciality-id={spec.id}
      style={
        {
          opacity: 0,
          ...(spec.accentColor ? { '--spec-accent': spec.accentColor } : {}),
        } as React.CSSProperties
      }
    >
      <svg
        className="speciality-svg-layer"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polyline
          ref={(el) => {
            lineEl = el;
            sync();
          }}
          className="speciality-pointer-line"
          points={points}
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>

      <div
        ref={(el) => {
          markerEl = el;
          sync();
        }}
        className={`speciality-marker ${spec.showFocusRing ? 'has-focus-ring' : ''}`}
        style={{
          left: `${spec.targetPos.x}%`,
          top: `${spec.targetPos.y}%`,
        }}
        aria-hidden="true"
      >
        <span className="speciality-marker-dot" />
        {spec.showFocusRing ? <span className="speciality-focus-ring" /> : null}
      </div>

      <div
        ref={(el) => {
          labelEl = el;
          sync();
        }}
        className="speciality-label-box"
        style={{
          left: `${lp.x}%`,
          top: `${lp.y}%`,
        }}
      >
        <p className="speciality-eyebrow">{spec.indexLabel}</p>
        <h3 className="speciality-title">{spec.title}</h3>
        <p className="speciality-summary">{spec.summary}</p>
        <p className="speciality-desc">{spec.description}</p>
      </div>
    </div>
  );
}
