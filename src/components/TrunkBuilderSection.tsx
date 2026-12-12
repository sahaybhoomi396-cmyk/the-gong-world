'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';

const TRUNK_OPTIONS = [
  {
    slug: 'the-petite-trunk',
    name: 'The Petite Trunk',
    capacity: 'Up to 3 Creations',
    price: 2500,
    note: 'Hand-stitched linen keepsake box with gold monogram',
  },
  {
    slug: 'the-atelier-chest',
    name: 'The Atelier Chest',
    capacity: 'Up to 5 Creations',
    price: 4500,
    note: 'Velvet-lined presentation chest with brass closures',
  },
  {
    slug: 'the-grand-shaadi-trunk',
    name: 'The Grand Shaadi Trunk',
    capacity: 'Up to 8 Creations',
    price: 7500,
    note: 'Double-tier leatherette trunk with bronze lock',
  },
];

type QuickTab = 'All' | 'Perfumes' | 'Swarovski' | 'Lingerie' | 'Chocolates';

export default function TrunkBuilderSection({ products }: { products: Product[] }) {
  const {
    trunkItems,
    selectedTrunkSlug,
    setSelectedTrunkSlug,
    toggleTrunkItem,
    removeFromTrunk,
    clearTrunkDraft,
    isInTrunk,
  } = useCart();

  const [tab, setTab] = useState<QuickTab>('All');

  const activeTier = TRUNK_OPTIONS.find((t) => t.slug === selectedTrunkSlug) || TRUNK_OPTIONS[1];
  const itemsSubtotal = trunkItems.reduce((sum, p) => sum + p.price, 0);
  const trunkTotal = activeTier.price + itemsSubtotal;

  const filteredQuickPicks = products
    .filter((p) => {
      const cat = p.category.toLowerCase();
      const hCat = (p.hamperCategory || '').toLowerCase();
      if (tab === 'Perfumes') return cat.includes('fragrance') || cat.includes('perfume');
      if (tab === 'Swarovski') return cat.includes('swarovski') || hCat === 'jewellery';
      if (tab === 'Lingerie') return cat.includes('lingerie') || hCat === 'lingerie';
      if (tab === 'Chocolates') return hCat === 'chocolate' || cat === 'hampers';
      return (
        cat.includes('swarovski') ||
        cat.includes('lingerie') ||
        cat.includes('fragrance') ||
        cat.includes('perfume') ||
        hCat === 'chocolate'
      );
    })
    .slice(0, 8);

  return (
    <section
      id="bespoke-trunk"
      style={{
        margin: '5.5rem 0',
        padding: '3.5rem 2rem',
        backgroundColor: 'var(--surface-alt)',
        border: '1px solid var(--line)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
        <span style={{ fontSize: '0.72rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
          Bespoke Gift Assembly
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
            letterSpacing: '0.05em',
            margin: '0.65rem 0 0.9rem 0',
          }}
        >
          Add to Your Bespoke Trunk
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
          Pair fine extraits, Swarovski crystal jewellery, and Victoria&apos;s Secret silk pieces inside an archival leatherette or velvet trunk. Tap <strong>+ Trunk</strong> anywhere across the store or assemble below.
        </p>
      </div>

      {/* Trunk Vessel Selector Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1px',
          backgroundColor: 'var(--line)',
          border: '1px solid var(--line)',
          marginBottom: '2.5rem',
        }}
      >
        {TRUNK_OPTIONS.map((option) => {
          const active = option.slug === activeTier.slug;
          return (
            <button
              key={option.slug}
              type="button"
              onClick={() => setSelectedTrunkSlug(option.slug)}
              style={{
                backgroundColor: active ? 'var(--btn-bg)' : 'var(--bg)',
                color: active ? 'var(--btn-ink)' : 'var(--ink)',
                border: 'none',
                padding: '1.5rem 1.25rem',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.5rem',
                transition: 'background-color 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.75 }}>
                  {option.capacity}
                </span>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', fontWeight: 600 }}>
                  ₹{option.price.toLocaleString('en-IN')}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 400 }}>
                {option.name}
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.75, lineHeight: 1.5 }}>{option.note}</div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600 }}>
                {active ? '✓ Selected Vessel' : 'Select Vessel'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Trunk Tray */}
      <div
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--line)',
          padding: '1.5rem',
          marginBottom: '2.5rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderBottom: '1px solid var(--line)',
            paddingBottom: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Your Trunk Selection · {activeTier.name}
            </span>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginTop: '0.2rem' }}>
              {trunkItems.length} {trunkItems.length === 1 ? 'Creation' : 'Creations'} Added — Est. Total ₹{trunkTotal.toLocaleString('en-IN')}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {trunkItems.length > 0 && (
              <button
                type="button"
                onClick={clearTrunkDraft}
                style={{
                  background: 'none',
                  border: '1px solid var(--line)',
                  color: 'var(--muted)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '0.75rem 1.1rem',
                  cursor: 'pointer',
                }}
              >
                Clear Items
              </button>
            )}
            <Link
              href="/gifting-edit"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-ink)',
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '0.85rem 1.8rem',
              }}
            >
              Personalize &amp; Seal Trunk →
            </Link>
          </div>
        </div>

        {trunkItems.length === 0 ? (
          <p style={{ color: 'var(--muted)', fontSize: '0.86rem', margin: '0.5rem 0' }}>
            No creations added yet — click <strong>+ Trunk</strong> on any Perfume, Swarovski crystal piece, or Victoria&apos;s Secret lingerie below or anywhere across the storefront.
          </p>
        ) : (
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            {trunkItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  border: '1px solid var(--line)',
                  backgroundColor: 'var(--bg)',
                  padding: '0.45rem 0.65rem 0.45rem 0.45rem',
                }}
              >
                <div style={{ position: 'relative', width: '36px', height: '44px', flexShrink: 0, backgroundColor: 'var(--photo-frame)' }}>
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    style={{ objectFit: item.imageUrl.includes('asset.swarovski.com') ? 'contain' : 'cover' }}
                    referrerPolicy="no-referrer"
                    unoptimized
                  />
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 500, color: 'var(--ink)' }}>
                    {item.name}
                    {item.volume ? ` (${item.volume})` : ''}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromTrunk(item.id)}
                  aria-label={`Remove ${item.name} from trunk`}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    padding: '0 0.25rem',
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Category Tabs to Add Directly to Trunk */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '0.85rem',
          marginBottom: '1.5rem',
        }}
      >
        {(['All', 'Perfumes', 'Swarovski', 'Lingerie', 'Chocolates'] as QuickTab[]).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: active ? '1.5px solid var(--ink)' : '1.5px solid transparent',
                paddingBottom: '0.4rem',
                marginBottom: '-0.85rem',
                color: active ? 'var(--ink)' : 'var(--muted)',
                fontWeight: active ? 600 : 400,
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {t === 'All' ? 'Curated Mix' : t === 'Swarovski' ? 'Swarovski Jewellery' : t === 'Lingerie' ? "Victoria's Secret Lingerie" : t}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          borderTop: '1px solid var(--line)',
          borderLeft: '1px solid var(--line)',
        }}
        className="trunk-quick-grid"
      >
        {filteredQuickPicks.map((item) => {
          const added = isInTrunk(item.id);
          return (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--cell-bg)',
                borderRight: '1px solid var(--line)',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Link href={`/product/${item.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', backgroundColor: 'var(--photo-frame)' }}>
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    style={{
                      objectFit: item.imageUrl.includes('asset.swarovski.com') ? 'contain' : 'cover',
                      padding: item.imageUrl.includes('asset.swarovski.com') ? '0.65rem' : undefined,
                    }}
                    referrerPolicy="no-referrer"
                    unoptimized
                  />
                </div>
                <div style={{ padding: '0.85rem 0.75rem 0.45rem 0.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                    {item.brand}
                    {item.swarovskiCollection ? ` · ${item.swarovskiCollection}` : ''}
                    {item.volume ? ` · ${item.volume}` : ''}
                  </div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginTop: '0.2rem',
                      minHeight: '2.1rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', marginTop: '0.2rem', display: 'flex', justifyContent: 'center', gap: '0.4rem', alignItems: 'baseline' }}>
                    {item.mrp && item.mrp > item.price && (
                      <span style={{ textDecoration: 'line-through', color: 'var(--muted)', fontSize: '0.7rem' }}>
                        ₹{item.mrp.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span>₹{item.price.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </Link>
              <div style={{ padding: '0.35rem 0.75rem 0.85rem 0.75rem' }}>
                <button
                  type="button"
                  onClick={() => toggleTrunkItem(item)}
                  style={{
                    width: '100%',
                    padding: '0.55rem',
                    border: '1px solid var(--ink)',
                    backgroundColor: added ? 'var(--btn-bg)' : 'transparent',
                    color: added ? 'var(--btn-ink)' : 'var(--ink)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {added ? '✓ Added to Trunk' : '+ Add to Trunk'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
