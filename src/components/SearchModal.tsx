'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/db';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_LINKS = [
  { label: 'Men', href: '/collections/men' },
  { label: 'Women', href: '/collections/women' },
  { label: 'Unisex', href: '/collections/unisex' },
  { label: 'Gifts for Her', href: '/collections/gifts-for-her' },
  { label: 'Gifts for Him', href: '/collections/gifts-for-him' },
  { label: 'Fragrances', href: '/collections/fragrances' },
  { label: 'Swarovski Jewellery', href: '/collections/swarovski-jewellery' },
  { label: "Victoria's Secret Lingerie", href: '/collections/victorias-secret-lingerie' },
  { label: 'Apparel', href: '/collections/apparel' },
  { label: 'The Gifting Edit', href: '/gifting-edit' },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    setLoading(true);
    fetch('/api/products', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Product[]) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));

    const timer = setTimeout(() => inputRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matches = trimmed
    ? products.filter((p) => {
        const audienceKeywords =
          p.giftFor === 'Him'
            ? 'men him masculine'
            : p.giftFor === 'Her'
            ? 'women her feminine'
            : 'unisex both men women him her';
        const haystack = `${p.name} ${p.brand} ${p.category} ${p.description} ${p.hamperCategory || ''} ${audienceKeywords}`.toLowerCase();
        return haystack.includes(trimmed);
      })
    : [];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        backgroundColor: 'rgba(23, 20, 18, 0.45)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          backgroundColor: 'var(--bg)',
          borderBottom: '1px solid var(--line)',
          padding: '2.5rem 1.5rem 3rem 1.5rem',
          maxHeight: '85vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          {/* Top Input Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              borderBottom: '1px solid var(--ink)',
              paddingBottom: '0.85rem',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="square">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fragrances, Swarovski jewellery, Victoria's Secret lingerie..."
              aria-label="Search creations"
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                outline: 'none',
                fontSize: '1.1rem',
                fontFamily: 'var(--font-display)',
                color: 'var(--ink)',
                letterSpacing: '0.03em',
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.7rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.35rem',
                color: 'var(--ink)',
                padding: '0.25rem 0.5rem',
              }}
            >
              ✕
            </button>
          </div>

          {/* Quick Browse Links */}
          {!trimmed && (
            <div style={{ marginTop: '2rem' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  marginBottom: '1rem',
                }}
              >
                Explore Collections
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {QUICK_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    style={{
                      padding: '0.6rem 1.1rem',
                      border: '1px solid var(--line)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                      textDecoration: 'none',
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {trimmed && (
            <div style={{ marginTop: '2rem' }}>
              <div
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  marginBottom: '1.25rem',
                }}
              >
                {loading
                  ? 'Searching catalogue...'
                  : `${matches.length} ${matches.length === 1 ? 'creation' : 'creations'} found`}
              </div>

              {!loading && matches.length === 0 ? (
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--muted)', margin: '2rem 0' }}>
                  No creations match &ldquo;{query}&rdquo;. Try searching for a brand, fragrance, Swarovski, or lingerie.
                </p>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '1.5rem',
                  }}
                >
                  {matches.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      style={{
                        textDecoration: 'none',
                        color: 'var(--ink)',
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--line)',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div style={{ aspectRatio: '4 / 5', backgroundColor: 'var(--photo-frame)', overflow: 'hidden' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: product.imageUrl.includes('asset.swarovski.com') ? 'contain' : 'cover',
                            padding: product.imageUrl.includes('asset.swarovski.com') ? '0.65rem' : undefined,
                          }}
                        />
                      </div>
                      <div style={{ padding: '0.85rem' }}>
                        <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                          {product.brand}
                          {product.volume ? ` · ${product.volume}` : ''}
                        </div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
                          {product.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.35rem' }}>
                          ₹{product.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
