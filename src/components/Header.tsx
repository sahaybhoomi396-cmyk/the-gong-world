'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import SearchModal from '@/components/SearchModal';
import type { Product } from '@/lib/db';

interface SubLink {
  label: string;
  href: string;
  accent?: boolean;
  external?: boolean;
}

interface MenuGroup {
  id: string;
  label: string;
  href?: string;
  children?: SubLink[];
}

const DEFAULT_BRANDS = ['The Gong World', 'Chanel', 'Diptyque', 'Valentino', 'YSL'];

export default function Header() {
  const { openCart, totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [brands, setBrands] = useState<string[]>(DEFAULT_BRANDS);
  const [showBanner, setShowBanner] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') setTheme('dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('gong_world_theme', next);
    } catch {
      // ignore storage failure
    }
  };

  useEffect(() => {
    if (!menuOpen) {
      setActiveSubmenu(null);
      return;
    }

    // Fetch live brands from catalogue so newly added / CSV-imported brands appear automatically
    fetch('/api/products', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Product[]) => {
        if (!Array.isArray(data) || data.length === 0) return;
        const unique = Array.from(new Set(data.map((p) => p.brand).filter(Boolean))).sort((a, b) =>
          a.localeCompare(b)
        );
        if (unique.length > 0) setBrands(unique);
      })
      .catch(() => {});

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const primaryMenu: MenuGroup[] = [
    {
      id: 'gifting-edit',
      label: 'THE GIFTING EDIT',
      href: '/gifting-edit',
    },
    {
      id: 'brands',
      label: 'SORT BY BRANDS',
      children: brands.map((b) => ({
        label: b,
        href: `/collections/${b.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      })),
    },
    {
      id: 'perfumes',
      label: 'PERFUMES & FRAGRANCES',
      children: [
        { label: 'All Fragrances', href: '/collections/fragrances' },
        { label: 'Designer Perfumes', href: '/collections/designer-perfume' },
        { label: 'Niche Perfumes', href: '/collections/niche-perfume' },
        { label: 'Luxury Perfumes', href: '/collections/luxury-perfume' },
        { label: 'Middle Eastern Perfumes', href: '/collections/middle-eastern-perfume' },
        { label: 'Women', href: '/collections/women' },
        { label: 'Men', href: '/collections/men' },
        { label: 'Unisex', href: '/collections/unisex' },
      ],
    },
    {
      id: 'jewellery',
      label: 'SWAROVSKI JEWELLERY',
      href: '/collections/swarovski-jewellery',
    },
    {
      id: 'lingerie',
      label: "VICTORIA'S SECRET LINGERIE",
      href: '/collections/victorias-secret-lingerie',
    },
    {
      id: 'apparel',
      label: 'APPAREL',
      href: '/collections/apparel',
    },
    {
      id: 'gifts',
      label: 'GIFTS',
      children: [
        { label: 'Gifts for Her', href: '/collections/gifts-for-her' },
        { label: 'Gifts for Him', href: '/collections/gifts-for-him' },
        { label: 'Unisex Gifts', href: '/collections/unisex' },
        { label: 'Create Your Own Trunk (Aetherlynx × Aditya Birla Capital)', href: '/gifting-edit', accent: true },
        { label: 'Corporate Gifts', href: '/corporate-gifts' },
      ],
    },
  ];

  const secondaryMenu: MenuGroup[] = [
    {
      id: 'world',
      label: 'THE WORLD OF GONG',
      children: [
        { label: 'The Gong World Editions', href: '/collections/the-gong-world' },
        { label: 'A New Chapter', href: '/' },
        { label: 'Aetherlynx × Aditya Birla Capital Partnership', href: '/gifting-edit' },
      ],
    },
    {
      id: 'services',
      label: 'SERVICES',
      children: [
        { label: 'Services for Professionals (Hotels & Restaurants)', href: '/services-for-professionals' },
        { label: 'Bespoke Gift Trunks', href: '/gifting-edit' },
        { label: 'Corporate Gifting', href: '/corporate-gifts' },
        { label: 'Delivery & Returns', href: '/returns' },
        { label: 'Private Consultation on WhatsApp', href: 'https://wa.me/919834051508', external: true },
      ],
    },
  ];

  const allGroups = [...primaryMenu, ...secondaryMenu];
  const currentSubGroup = allGroups.find((g) => g.id === activeSubmenu);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveSubmenu(null);
  };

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
              Complimentary insured delivery across India · Bespoke Gifting &amp; Aetherlynx × Aditya Birla Capital Cards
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
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--line)',
            padding: '1.25rem 2.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '1rem',
            transition: 'background-color 0.25s ease',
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

          {/* Right: Quiet Utility Icons + Dark Mode Toggle + Locale */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1.15rem' }}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                background: 'none',
                border: '1px solid var(--line)',
                cursor: 'pointer',
                padding: '0.28rem 0.55rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--ink)',
                fontSize: '0.62rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {theme === 'dark' ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.5">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span className="header-menu-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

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
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-ink)',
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

      {/* Trudon-style Left Slide-Out Luxury Menu Drawer */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            backgroundColor: 'rgba(10, 9, 8, 0.55)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
          }}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '370px',
              height: '100%',
              backgroundColor: 'var(--surface)',
              borderRight: '1px solid var(--line)',
              padding: '2.25rem 2.5rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-display)',
            }}
          >
            <div>
              {/* Top Close Button (square outline like Trudon) */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  style={{
                    width: '32px',
                    height: '32px',
                    border: '1px solid var(--line)',
                    backgroundColor: 'var(--surface)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    color: 'var(--ink)',
                  }}
                >
                  ✕
                </button>

                {currentSubGroup && (
                  <button
                    type="button"
                    onClick={() => setActiveSubmenu(null)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--muted)',
                    }}
                  >
                    ← Back
                  </button>
                )}
              </div>

              {/* Drill-down Submenu View */}
              {currentSubGroup ? (
                <div className="fade-in">
                  <div
                    style={{
                      fontSize: '0.95rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--ink)',
                      paddingBottom: '1.25rem',
                      marginBottom: '1.5rem',
                      borderBottom: '1px solid var(--line)',
                    }}
                  >
                    {currentSubGroup.label}
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {currentSubGroup.children?.map((child) => (
                      <li key={child.label}>
                        {child.external ? (
                          <a
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenu}
                            style={{
                              fontSize: '1rem',
                              color: 'var(--ink)',
                              textDecoration: 'none',
                            }}
                          >
                            {child.label}
                          </a>
                        ) : (
                          <Link
                            href={child.href}
                            onClick={closeMenu}
                            style={{
                              fontSize: '1rem',
                              color: child.accent ? '#B5432E' : 'var(--ink)',
                              fontWeight: child.accent ? 600 : 400,
                              textDecoration: 'none',
                            }}
                          >
                            {child.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* Main Top-Level Menu View (Trudon hierarchy) */
                <div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {primaryMenu.map((item) => (
                      <li key={item.id}>
                        {item.href ? (
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              fontSize: '0.95rem',
                              letterSpacing: '0.08em',
                              textTransform: 'uppercase',
                              color: item.id === 'gifting-edit' ? '#B5432E' : 'var(--ink)',
                              textDecoration: 'none',
                            }}
                          >
                            <span>{item.label}</span>
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveSubmenu(item.id)}
                            style={{
                              width: '100%',
                              background: 'none',
                              border: 'none',
                              padding: 0,
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              fontFamily: 'var(--font-display)',
                              fontSize: '0.95rem',
                              letterSpacing: '0.08em',
                              textTransform: 'uppercase',
                              color: 'var(--ink)',
                              textAlign: 'left',
                            }}
                          >
                            <span>{item.label}</span>
                            <span style={{ fontSize: '1.15rem', opacity: 0.7 }} aria-hidden="true">›</span>
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* Divider */}
                  <div style={{ borderTop: '1px solid var(--line)', margin: '2rem 0' }} />

                  {/* Secondary Maison & Services */}
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {secondaryMenu.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setActiveSubmenu(item.id)}
                          style={{
                            width: '100%',
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.95rem',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'var(--ink)',
                            textAlign: 'left',
                          }}
                        >
                          <span>{item.label}</span>
                          <span style={{ fontSize: '1.15rem', opacity: 0.7 }} aria-hidden="true">›</span>
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Divider */}
                  <div style={{ borderTop: '1px solid var(--line)', margin: '2rem 0 0 0' }} />
                </div>
              )}
            </div>

            {/* Bottom Quiet Utility Links (like Trudon's My Account / Find a store / Contact us) */}
            <ul
              style={{
                listStyle: 'none',
                padding: '2.5rem 0 0 0',
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
                fontSize: '0.92rem',
              }}
            >
              <li>
                <Link href="/admin/login" onClick={closeMenu} style={{ color: 'var(--ink)', textDecoration: 'none' }}>
                  Atelier Portal
                </Link>
              </li>
              <li>
                <Link href="/corporate-gifts" onClick={closeMenu} style={{ color: 'var(--ink)', textDecoration: 'none' }}>
                  Corporate Gifting
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/919834051508"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  style={{ color: 'var(--ink)', textDecoration: 'none' }}
                >
                  Contact us
                </a>
              </li>
              <li>
                <Link href="/returns" onClick={closeMenu} style={{ color: 'var(--ink)', textDecoration: 'none' }}>
                  Delivery &amp; Returns
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
