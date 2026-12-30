'use client';

import { useState } from 'react';
import { useExperienceStore } from '@/state/experienceStore';

const NAV_ITEMS = [
  { id: 'chapter-hero', label: 'Showcase', chapter: 0 },
  { id: 'exploded-edition-ultra-peachy-keen', label: 'Peachy', chapter: 0 },
  { id: 'exploded-edition-original-green', label: 'Original', chapter: 2 },
  { id: 'exploded-edition-blue-edition', label: 'Blue', chapter: 4 },
];

export function BrandNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeChapter = useExperienceStore((s) => s.activeChapter);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="brand-nav">
      <div className="brand-nav-inner">
        <a
          href="#chapter-hero"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('chapter-hero');
          }}
        >
          <span className="brand-claw-bar" aria-hidden="true" />
          <span className="brand-wordmark">MONSTER</span>
          <span className="brand-submark">3D EXPERIENCE</span>
        </a>

        <nav className="brand-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeChapter === item.chapter ||
              (item.chapter === 1 && (activeChapter === 2 || activeChapter === 3));
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`brand-link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="brand-mobile-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen ? (
        <nav className="brand-mobile-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="brand-mobile-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

