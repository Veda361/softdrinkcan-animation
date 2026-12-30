'use client';

import { useState } from 'react';

const NAV_ITEMS = [{ id: 'cinematic-video-showcase', label: 'Showcase' }];

export function BrandNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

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
          href="#cinematic-video-showcase"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('cinematic-video-showcase');
          }}
        >
          <span className="brand-claw-bar" aria-hidden="true" />
          <span className="brand-wordmark">MONSTER</span>
          <span className="brand-submark">CINEMATIC EXPERIENCE</span>
        </a>

        <nav className="brand-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="brand-link is-active"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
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
