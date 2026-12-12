'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import styles from './ProductCard.module.css';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleTrunkItem, isInTrunk } = useCart();
  const [imgSrc, setImgSrc] = useState(product.imageUrl || FALLBACK_IMAGE);

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const inTrunk = isInTrunk(product.id);

  return (
    <div className={`${styles.card} fade-in`}>
      <Link href={`/product/${product.slug}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
        <div className={styles.imageWrapper}>
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            className={styles.productImage}
            style={
              imgSrc.includes('asset.swarovski.com')
                ? { objectFit: 'contain', padding: '0.75rem' }
                : undefined
            }
            referrerPolicy="no-referrer"
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            unoptimized
          />
          {product.isPreOrder ? (
            <span className={styles.newBadge}>
              PRE-ORDER ONLY{product.discountPercent ? ` · ${product.discountPercent}% OFF` : ''}
            </span>
          ) : (
            product.isNew && <span className={styles.newBadge}>ATELIER EXCLUSIVE</span>
          )}
          {isLowStock && (
            <span className={styles.scarcityBadge}>Only {product.stock} remaining in atelier</span>
          )}
        </div>

        <div className={styles.info}>
          <span className={styles.brandCategory}>
            {product.brand} — {product.swarovskiCollection || product.category}
            {product.volume ? ` · ${product.volume}` : ''}
          </span>
          <div className={styles.namePrice}>
            <span className={styles.name}>{product.name}</span>
            <span className={styles.price}>
              {product.mrp && product.mrp > product.price && (
                <span style={{ textDecoration: 'line-through', opacity: 0.55, marginRight: '0.4rem', fontSize: '0.88em' }}>
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              )}
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </Link>

      <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', display: 'flex', gap: '0.5rem' }}>
        <button
          className={styles.addBtn}
          style={{ flex: 2 }}
          onClick={() => addToCart(product)}
        >
          {product.isPreOrder ? 'Pre-Order' : 'Acquire Creation'}
        </button>
        <button
          type="button"
          className={styles.addBtn}
          style={{
            flex: 1,
            backgroundColor: inTrunk ? 'var(--btn-bg)' : 'transparent',
            color: inTrunk ? 'var(--btn-ink)' : 'var(--ink)',
            border: '1px solid var(--ink)',
          }}
          onClick={() => toggleTrunkItem(product)}
        >
          {inTrunk ? '✓ Trunk' : '+ Trunk'}
        </button>
      </div>
    </div>
  );
}
