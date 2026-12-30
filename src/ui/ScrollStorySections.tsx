'use client';

import { FLAVOURS } from '@/config/flavours';

/**
 * Pure scroll-progress track driving the 5-edition exploded product experience
 * without overlapping fixed HUD typography.
 */
export function ScrollStorySections() {
  return (
    <div id="scroll-story-track" className="scroll-story-track" aria-hidden="true">
      <section id="chapter-hero" className="story-chapter" />

      <div id="exploded-showcase-track" className="exploded-showcase-track">
        {FLAVOURS.map((flavour) => (
          <section
            key={flavour.id}
            id={`exploded-edition-${flavour.id}`}
            className="exploded-edition-chapter"
          />
        ))}
      </div>
    </div>
  );
}
