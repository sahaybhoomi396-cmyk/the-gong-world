'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { openCart, totalItems } = useCart();

  return (
    <div className="header-wrapper">
      <header
        className="site-header"
        style={{
          borderBottom: '1px solid var(--line)',
          padding: '3.5rem 0 2.5rem 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
          fontFamily: 'var(--font-display)',
        }}
      >
        {/* Dominant Wordmark Anchor */}
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--ink)' }}>
          <h1
            className="site-wordmark"
            style={{
              margin: 0,
              fontSize: '3.6rem',
              fontFamily: 'var(--font-display)',
              color: 'var(--ink)',
              letterSpacing: '0.28em',
              fontWeight: 400,
              textAlign: 'center',
              textTransform: 'uppercase',
              lineHeight: 1.1,
            }}
          >
            THE GONG WORLD
          </h1>
        </Link>

        {/* Secondary Subdued Navigation Bar */}
        <div
          className="header-bar"
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--line)',
          }}
        >
          {/* Left: Quiet Taxonomy Links */}
          <nav className="header-nav" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/collections/gifts-for-her"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
            >
              Gifts for Her
            </Link>
            <Link
              href="/collections/gifts-for-him"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
            >
              Gifts for Him
            </Link>
            <Link
              href="/collections/fragrances"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
            >
              Fragrances
            </Link>
            <Link
              href="/collections/apparel"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
            >
              Apparel
            </Link>
            <Link
              href="/gifting-edit"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: '#B5432E', /* Accent color for Shaadi Gifting Edit */
                fontSize: '0.75rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontWeight: 600,
                transition: 'color 0.3s ease',
              }}
            >
              The Gifting Edit
            </Link>
            <Link
              href="/admin/login"
              className="nav-link"
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                opacity: 0.7,
                transition: 'opacity 0.3s ease',
              }}
            >
              Atelier Portal
            </Link>
          </nav>

          {/* Right: Subdued Icons */}
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button
              aria-label="Search"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem', opacity: 0.85 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="square">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button
              aria-label="Wishlist"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem', opacity: 0.85 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="square">
                <path d="M20.8 4.6c-1.6-1.5-4-1.5-5.6 0l-.6 .6-.6-.6c-1.6-1.5-4-1.5-5.6 0-1.8 1.7-1.8 4.5 0 6.2l6.2 6.2 6.2-6.2c1.8-1.7 1.8-4.5 0-6.2z" />
              </svg>
            </button>
            <button
              onClick={openCart}
              aria-label="Bag"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                position: 'relative',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="square">
                <path d="M6 2l3 7h6l3-7" />
                <rect x="4" y="9" width="16" height="13" />
              </svg>
              {totalItems > 0 && (
                <span
                  style={{
                    fontSize: '0.65rem',
                    fontFamily: 'monospace',
                    fontWeight: 600,
                    backgroundColor: 'var(--ink)',
                    color: '#F7F4EF',
                    padding: '2px 6px',
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
