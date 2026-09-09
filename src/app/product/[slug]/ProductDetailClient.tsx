'use client';

import React, { useState } from 'react';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Quantity
        </span>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line)', backgroundColor: '#FFFFFF' }}>
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            style={{ border: 'none', background: 'none', padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '1rem' }}
          >
            -
          </button>
          <span style={{ padding: '0 0.75rem', fontFamily: 'monospace', fontSize: '0.95rem' }}>{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            style={{ border: 'none', background: 'none', padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '1rem' }}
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
          backgroundColor: '#171412',
          color: '#F7F4EF',
          border: 'none',
          fontSize: '0.8rem',
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'background 0.2s ease',
        }}
      >
        Add to Bag — ₹{(product.price * quantity).toLocaleString('en-IN')}
      </button>
    </div>
  );
}
