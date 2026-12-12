'use client';

import React, { useState, useMemo } from 'react';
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
  enableCollectionFilter = false,
  maxItemsInAllCollection,
  showPreOrderNotice = false,
  emptyMessage = 'No creations currently available in this selection.',
}: {
  products: Product[];
  initialView?: GridViewDensity;
  showViewSwitcher?: boolean;
  enableCollectionFilter?: boolean;
  maxItemsInAllCollection?: number;
  showPreOrderNotice?: boolean;
  emptyMessage?: string;
}) {
  const { addToCart, toggleTrunkItem, isInTrunk } = useCart();
  const [view, setView] = useState<GridViewDensity>(initialView);
  const [selectedCollection, setSelectedCollection] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const collections = useMemo(() => {
    const names = Array.from(
      new Set(products.map((p) => p.swarovskiCollection).filter(Boolean) as string[])
    );
    return names.length > 0 ? ['All', ...names] : [];
  }, [products]);

  const displayedProducts = useMemo(() => {
    const byCollection =
      selectedCollection === 'All'
        ? products
        : products.filter((p) => p.swarovskiCollection === selectedCollection);
    if (selectedCollection === 'All' && maxItemsInAllCollection && byCollection.length > maxItemsInAllCollection) {
      return byCollection.slice(0, maxItemsInAllCollection);
    }
    return byCollection;
  }, [products, selectedCollection, maxItemsInAllCollection]);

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
      {showPreOrderNotice && (
        <div className={styles.preOrderBanner}>
          <span>Swarovski Concierge · Pre-Order Only (Ships Insured in Original Boutique Box)</span>
          <span>20% – 30% Off Official Retail MRP</span>
        </div>
      )}

      {enableCollectionFilter && collections.length > 1 && (
        <div className={styles.collectionBar} role="group" aria-label="Filter by Swarovski Collection">
          {collections.map((col) => {
            const active = selectedCollection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => setSelectedCollection(col)}
                className={`${styles.collectionChip} ${active ? styles.collectionChipActive : ''}`}
              >
                {col === 'All' ? `All Collections (${products.length})` : col}
              </button>
            );
          })}
        </div>
      )}

      {showViewSwitcher && (
        <div className={styles.toolbar}>
          <span className={styles.countLabel}>
            Showing {displayedProducts.length}
            {selectedCollection === 'All' && maxItemsInAllCollection && products.length > displayedProducts.length
              ? ` of ${products.length}`
              : ''}{' '}
            {displayedProducts.length === 1 ? 'creation' : 'creations'}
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
        {displayedProducts.map((product) => {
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
                    style={
                      imgSrc.includes('asset.swarovski.com')
                        ? { objectFit: 'contain', padding: '0.75rem' }
                        : undefined
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [product.id]: true }))}
                    unoptimized
                  />
                  {product.isPreOrder && view !== 6 ? (
                    <span className={styles.badge}>Pre-Order Only</span>
                  ) : (
                    product.volume && view !== 6 && (
                      <span className={styles.badge}>{product.volume}</span>
                    )
                  )}
                  {product.discountPercent && view !== 6 && (
                    <span className={styles.discountBadge}>{product.discountPercent}% OFF</span>
                  )}
                </div>

                <div className={styles.meta}>
                  {view !== 6 && (
                    <span className={styles.brandLine}>
                      {product.brand}
                      {product.swarovskiCollection ? ` · ${product.swarovskiCollection}` : ''}
                      {product.volume ? ` · ${product.volume}` : ''}
                    </span>
                  )}
                  <h3 className={styles.title}>{product.name}</h3>
                  {view === 6 && (product.volume || product.discountPercent) && (
                    <span className={styles.volume}>
                      {product.volume ? product.volume : `${product.discountPercent}% OFF MRP`}
                    </span>
                  )}
                  <div className={styles.priceRow}>
                    {product.mrp && product.mrp > product.price && (
                      <span className={styles.mrpStrike}>₹{product.mrp.toLocaleString('en-IN')}</span>
                    )}
                    <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </Link>

              {view === 6 ? (
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.quickPlusBtn}
                    onClick={() => addToCart(product)}
                    title={product.isPreOrder ? 'Pre-Order' : 'Add to Bag'}
                    aria-label={`${product.isPreOrder ? 'Pre-Order' : 'Add'} ${product.name}`}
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
                    {product.isPreOrder ? 'Pre-Order' : 'Add to Bag'}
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
