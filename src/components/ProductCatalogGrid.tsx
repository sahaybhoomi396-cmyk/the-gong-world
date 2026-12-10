'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import styles from './ProductCatalogGrid.module.css';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop';

export type GridViewDensity = 2 | 4 | 6;

export default function ProductCatalogGrid({
  products,
  initialView = 4,
  showViewSwitcher = true,
  emptyMessage = 'No creations currently available in this selection.',
}: {
  products: Product[];
  initialView?: GridViewDensity;
  showViewSwitcher?: boolean;
  emptyMessage?: string;
}) {
  const { addToCart, toggleTrunkItem, isInTrunk } = useCart();
  const [view, setView] = useState<GridViewDensity>(initialView);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--muted)' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
          {emptyMessage}
        </p>
      </div>
    );
  }

  const viewClass =
    view === 2 ? styles.view2 : view === 6 ? styles.view6 : styles.view4;

  return (
    <div>
      {showViewSwitcher && (
        <div className={styles.toolbar}>
          <span className={styles.countLabel}>
            {products.length} {products.length === 1 ? 'creation' : 'creations'}
          </span>

          <div className={styles.viewSwitcher} role="group" aria-label="Grid view options">
            <span>View</span>
            {([2, 4, 6] as GridViewDensity[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setView(option)}
                aria-pressed={view === option}
                title={
                  option === 2
                    ? 'Editorial 2-column view'
                    : option === 4
                      ? 'Gallery 4-column view'
                      : 'Lookbook 6-column view'
                }
                className={`${styles.viewBtn} ${view === option ? styles.viewBtnActive : ''}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={`${styles.grid} ${viewClass}`}>
        {products.map((product) => {
          const inTrunk = isInTrunk(product.id);
          const imgSrc = failedImages[product.id] ? FALLBACK_IMAGE : product.imageUrl || FALLBACK_IMAGE;

          return (
            <article key={product.id} className={`${styles.cell} fade-in`}>
              <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.imageBox}>
                  <Image
                    src={imgSrc}
                    alt={product.name}
                    fill
                    className={styles.img}
                    onError={() => setFailedImages((prev) => ({ ...prev, [product.id]: true }))}
                    unoptimized
                  />
                  {product.volume && view !== 6 && (
                    <span className={styles.badge}>{product.volume}</span>
                  )}
                </div>

                <div className={styles.meta}>
                  {view !== 6 && (
                    <span className={styles.brandLine}>
                      {product.brand}
                      {product.volume ? ` · ${product.volume}` : ''}
                    </span>
                  )}
                  <h3 className={styles.title}>{product.name}</h3>
                  {view === 6 && product.volume && (
                    <span className={styles.volume}>{product.volume}</span>
                  )}
                  <div className={styles.price}>₹{product.price.toLocaleString('en-IN')}</div>
                </div>
              </Link>

              {view === 6 ? (
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.quickPlusBtn}
                    onClick={() => addToCart(product)}
                    title="Add to Bag"
                    aria-label={`Add ${product.name} to bag`}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className={`${styles.quickTrunkPill} ${inTrunk ? styles.quickTrunkPillActive : ''}`}
                    onClick={() => toggleTrunkItem(product)}
                    title="Add to Trunk"
                  >
                    {inTrunk ? '✓ Trunk' : '+ Trunk'}
                  </button>
                </div>
              ) : (
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.bagBtn}
                    onClick={() => addToCart(product)}
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    className={`${styles.trunkBtn} ${inTrunk ? styles.trunkBtnActive : ''}`}
                    onClick={() => toggleTrunkItem(product)}
                  >
                    {inTrunk ? '✓ In Trunk' : '+ Trunk'}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
