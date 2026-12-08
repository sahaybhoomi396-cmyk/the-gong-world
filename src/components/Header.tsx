'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import SearchModal from '@/components/SearchModal';

const MENU_SECTIONS = [
  {
    heading: 'Shop By',
    links: [
      { label: 'Women', href: '/collections/women' },
      { label: 'Men', href: '/collections/men' },
      { label: 'Unisex', href: '/collections/unisex' },
      { label: 'Gifts for Her', href: '/collections/gifts-for-her' },
      { label: 'Gifts for Him', href: '/collections/gifts-for-him' },
    ],
  },
  {
    heading: 'Collections',
    links: [
      { label: 'Fragrances', href: '/collections/fragrances' },
      { label: 'Luxury Candles', href: '/collections/luxury-candles' },
      { label: 'Apparel', href: '/collections/apparel' },
      { label: 'The Gifting Edit — Create Your Trunk', href: '/gifting-edit', accent: true },
      { label: 'Corporate Gifts', href: '/corporate-gifts' },
    ],
  },
  {
    heading: 'The Maison',
    links: [
      { label: 'Atelier Portal', href: '/admin/login' },
      { label: 'Delivery & Returns', href: '/returns' },
      { label: 'Concierge via WhatsApp', href: 'https://wa.me/919834051508', external: true },
    ],
  },
];

export default function Header() {
  const { openCart, totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 90, width: '100%' }}>
        {/* Top Brass Announcement Bar */}
        {showBanner && (
          <div
            className="announcement-bar"
            style={{
              backgroundColor: '#A78A58',
              color: '#171412',
              padding: '0.6rem 2.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.03em',
              textAlign: 'center',
            }}
          >
            <span>
              Complimentary insured delivery across India · Bespoke Gifting &amp; ABCD × Aditya Birla Gift Cards
            </span>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              style={{
                position: 'absolute',
                right: '1.25rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#171412',
                fontSize: '1rem',
                lineHeight: 1,
                padding: '0.25rem',
                opacity: 0.85,
              }}
            >
              ✕
            </button>
          </div>
        )}

        {/* Main 3-Column Luxury Header */}
        <header
          className="trudon-header"
          style={{
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid var(--line)',
            padding: '1.25rem 2.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          {/* Left: Minimal Menu Trigger */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: 'var(--ink)',
                padding: '0.25rem 0',
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                letterSpacing: '0.04em',
              }}
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="var(--ink)" strokeWidth="1.2">
                <line x1="0" y1="1" x2="20" y2="1" />
                <line x1="0" y1="7" x2="20" y2="7" />
                <line x1="0" y1="13" x2="20" y2="13" />
              </svg>
              <span className="header-menu-label">Menu</span>
            </button>
          </div>

          {/* Center: Centered Serif Wordmark */}
          <Link
            href="/"
            style={{
              textDecoration: 'none',
              color: 'var(--ink)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              className="trudon-wordmark"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 2.3vw, 2.1rem)',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                lineHeight: 1.05,
                whiteSpace: 'nowrap',
              }}
            >
              THE GONG WORLD
            </span>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                letterSpacing: '0.28em',
                color: 'var(--ink)',
                marginTop: '0.22rem',
                opacity: 0.85,
              }}
            >
              . ATELIER .
            </span>
          </Link>

          {/* Right: Quiet Utility Icons + Locale */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1.35rem' }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.35" strokeLinecap="square">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <Link
              href="/gifting-edit"
              aria-label="The Gifting Edit"
              className="header-desktop-icon"
              style={{ padding: '0.2rem', display: 'flex', alignItems: 'center', color: 'var(--ink)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.35" strokeLinecap="square">
                <path d="M12 21s-6-5.35-6-10a6 6 0 1 1 12 0c0 4.65-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
            </Link>

            <Link
              href="/admin/login"
              aria-label="Atelier Portal"
              className="header-desktop-icon"
              style={{ padding: '0.2rem', display: 'flex', alignItems: 'center', color: 'var(--ink)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.35" strokeLinecap="square">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
              </svg>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Bag"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.2rem',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.35" strokeLinecap="square">
                <path d="M6 2l3 7h6l3-7" />
                <rect x="4" y="9" width="16" height="13" />
              </svg>
              <span
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-8px',
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  backgroundColor: 'var(--ink)',
                  color: '#FFFFFF',
                  minWidth: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {totalItems}
              </span>
            </button>

            <span
              className="header-locale"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                color: 'var(--ink)',
                marginLeft: '0.25rem',
                whiteSpace: 'nowrap',
              }}
            >
              IN | ₹
            </span>
          </div>
        </header>
      </div>

      {/* Left Slide-Out Luxury Menu Drawer */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            backgroundColor: 'rgba(23, 20, 18, 0.4)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
          }}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '400px',
              height: '100%',
              backgroundColor: '#F7F4EF',
              borderRight: '1px solid var(--line)',
              padding: '2.25rem 2rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--line)',
                  paddingBottom: '1.25rem',
                  marginBottom: '2rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  THE GONG WORLD
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.25rem', color: 'var(--ink)', padding: '0.25rem' }}
                >
                  ✕
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
                {MENU_SECTIONS.map((section) => (
                  <div key={section.heading}>
                    <div
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: '0.9rem',
                      }}
                    >
                      {section.heading}
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {section.links.map((item) => (
                        <li key={item.label}>
                          {'external' in item && item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMenuOpen(false)}
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.15rem',
                                color: 'var(--ink)',
                                textDecoration: 'none',
                              }}
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.15rem',
                                color: 'accent' in item && item.accent ? '#B5432E' : 'var(--ink)',
                                fontWeight: 'accent' in item && item.accent ? 600 : 400,
                                textDecoration: 'none',
                              }}
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '1.25rem', marginTop: '2.5rem', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>
              IN | ₹ · BESPOKE CONCIERGE +91 98340 51508
            </div>
          </aside>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
