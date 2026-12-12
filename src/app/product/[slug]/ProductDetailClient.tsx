'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleTrunkItem, isInTrunk } = useCart();
  const [quantity, setQuantity] = useState(1);
  const inTrunk = isInTrunk(product.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Quantity
        </span>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line)', backgroundColor: 'var(--surface)' }}>
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            style={{ border: 'none', background: 'none', padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '1rem', color: 'var(--ink)' }}
          >
            -
          </button>
          <span style={{ padding: '0 0.75rem', fontFamily: 'monospace', fontSize: '0.95rem', color: 'var(--ink)' }}>{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            style={{ border: 'none', background: 'none', padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '1rem', color: 'var(--ink)' }}
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={() => addToCart(product, quantity)}
        style={{
          width: '100%',
          padding: '1.1rem',
          backgroundColor: 'var(--btn-bg)',
          color: 'var(--btn-ink)',
          border: 'none',
          fontSize: '0.8rem',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'background 0.2s ease',
        }}
      >
        {product.isPreOrder ? 'Pre-Order Now' : 'Add to Bag'} — ₹{(product.price * quantity).toLocaleString('en-IN')}
      </button>

      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => toggleTrunkItem(product)}
          style={{
            flex: 1,
            padding: '1rem',
            backgroundColor: inTrunk ? 'var(--btn-bg)' : 'var(--surface)',
            color: inTrunk ? 'var(--btn-ink)' : 'var(--ink)',
            border: '1px solid var(--ink)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          {inTrunk ? '✓ Added to Custom Trunk' : '+ Add to Bespoke Trunk'}
        </button>
        {inTrunk && (
          <Link
            href="/gifting-edit"
            style={{
              padding: '1rem 1.25rem',
              border: '1px solid var(--ink)',
              color: 'var(--ink)',
              textDecoration: 'none',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            View Trunk →
          </Link>
        )}
      </div>
    </div>
  );
}
