'use client';

import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'zyntra-edition-original', label: 'Original' },
  { id: 'zyntra-edition-blackout', label: 'Blackout' },
];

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
          href="#zyntra-hero"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('zyntra-hero');
          }}
        >
          <span
            className="brand-claw-bar"
            style={{ background: '#8b5cf6', boxShadow: '0 0 10px rgba(139, 92, 246, 0.45)' }}
            aria-hidden="true"
          />
          <span className="brand-wordmark">ZYNTRA</span>
          <span className="brand-submark">CYBER ENERGY</span>
        </a>

        <nav className="brand-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`brand-link ${idx === 0 ? 'is-active' : ''}`}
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
