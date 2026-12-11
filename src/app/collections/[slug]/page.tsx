import React from 'react';
import Link from 'next/link';
import ProductCatalogGrid from '@/components/ProductCatalogGrid';
import { fetchAllProducts } from '@/lib/db';
import CollectionBrandSelect from './CollectionBrandSelect';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).toLowerCase();
  const allProducts = await fetchAllProducts();

  const isMen = decodedSlug === 'men' || decodedSlug === 'gifts-for-him';
  const isWomen = decodedSlug === 'women' || decodedSlug === 'gifts-for-her';
  const isUnisex = decodedSlug === 'unisex';
  const isCandles = decodedSlug === 'luxury-candles' || decodedSlug === 'candles';
  const isFragrances = decodedSlug === 'fragrances' || decodedSlug === 'perfumes';
  const isSwarovski =
    decodedSlug === 'swarovski-jewellery' ||
    decodedSlug === 'swarovski' ||
    decodedSlug === 'jewellery' ||
    decodedSlug === 'jewelry';
  const isLingerie =
    decodedSlug === 'victorias-secret-lingerie' ||
    decodedSlug === 'victorias-secret' ||
    decodedSlug === 'lingerie';

  // Filter by audience, fragrances, luxury candles, jewellery, lingerie, or matching brand/category
  const filteredProducts = allProducts.filter((p) => {
    if (isMen) {
      const g = p.giftFor || 'Both';
      return g === 'Him' || g === 'Both';
    }
    if (isWomen) {
      const g = p.giftFor || 'Both';
      return g === 'Her' || g === 'Both';
    }
    if (isUnisex) {
      return !p.giftFor || p.giftFor === 'Both';
    }
    if (isCandles) {
      const cat = p.category.toLowerCase();
      const hCat = (p.hamperCategory || '').toLowerCase();
      const nm = p.name.toLowerCase();
      return cat.includes('candle') || hCat === 'candle' || nm.includes('candle') || cat === 'home & object';
    }
    if (isSwarovski) {
      const cat = p.category.toLowerCase();
      return cat.includes('swarovski') || p.brand.toLowerCase().includes('swarovski') || (p.hamperCategory || '').toLowerCase() === 'jewellery';
    }
    if (isLingerie) {
      const cat = p.category.toLowerCase();
      return cat.includes('lingerie') || p.brand.toLowerCase().includes('victoria') || (p.hamperCategory || '').toLowerCase() === 'lingerie';
    }
    if (isFragrances) {
      const cat = p.category.toLowerCase();
      return cat.includes('fragrance') || cat.includes('perfume') || (p.hamperCategory || '').toLowerCase() === 'perfume';
    }

    const brandSlug = p.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const categorySlug = p.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const brandName = p.brand.toLowerCase();
    const categoryName = p.category.toLowerCase();

    return (
      brandSlug === decodedSlug ||
      categorySlug === decodedSlug ||
      brandName === decodedSlug ||
      categoryName === decodedSlug
    );
  });

  const titleMap: Record<string, string> = {
    men: 'Men',
    women: 'Women',
    unisex: 'Unisex',
    'gifts-for-him': 'Gifts for Him',
    'gifts-for-her': 'Gifts for Her',
    'luxury-candles': 'Luxury Candles',
    candles: 'Luxury Candles',
    fragrances: 'Fragrances',
    'designer-perfume': 'Designer Perfumes',
    'niche-perfume': 'Niche Perfumes',
    'luxury-perfume': 'Luxury Perfumes',
    'middle-eastern-perfume': 'Middle Eastern Perfumes',
    'swarovski-jewellery': 'Swarovski Jewellery',
    swarovski: 'Swarovski Jewellery',
    jewellery: 'Swarovski Jewellery',
    jewelry: 'Swarovski Jewellery',
    'victorias-secret-lingerie': "Victoria's Secret Lingerie",
    'victorias-secret': "Victoria's Secret Lingerie",
    lingerie: "Victoria's Secret Lingerie",
  };

  const collectionTitle =
    titleMap[decodedSlug] ||
    slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const dynamicBrands = Array.from(new Set(allProducts.map((p) => p.brand).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b)
  );

  const filterTabs = [
    { label: 'Fragrances', href: '/collections/fragrances', key: 'fragrances' },
    { label: 'Women', href: '/collections/women', key: 'women' },
    { label: 'Men', href: '/collections/men', key: 'men' },
    { label: 'Unisex', href: '/collections/unisex', key: 'unisex' },
    { label: 'Swarovski Jewellery', href: '/collections/swarovski-jewellery', key: 'swarovski-jewellery' },
    { label: "Victoria's Secret Lingerie", href: '/collections/victorias-secret-lingerie', key: 'victorias-secret-lingerie' },
    { label: 'Luxury Candles', href: '/collections/luxury-candles', key: 'luxury-candles' },
  ];

  return (
    <main className="container fade-in" style={{ paddingTop: '3.5rem' }}>
      {/* Title block sits in generous isolated whitespace */}
      <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '2.5rem', marginBottom: '2.5rem' }}>
        <Link
          href="/"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            textDecoration: 'none',
            display: 'inline-block',
            marginBottom: '1.25rem',
          }}
        >
          ← Main Storefront
        </Link>

        <span style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Curated Collection
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3rem',
            fontWeight: 400,
            margin: '0.6rem 0 0 0',
            letterSpacing: '0.06em',
            lineHeight: 1.15,
          }}
        >
          {collectionTitle}
        </h1>

        <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginTop: '0.85rem' }}>
          {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}. Fully considered.
        </p>
      </div>

      {/* Clean Single-Row Minimal Filter Bar + Brand Dropdown */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
          marginBottom: '2.25rem',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '1.25rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            flexWrap: 'wrap',
            fontSize: '0.72rem',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
          }}
        >
          {filterTabs.map((tab) => {
            const isActive = tab.key === decodedSlug;
            return (
              <Link
                key={tab.label}
                href={tab.href}
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--muted)',
                  fontWeight: isActive ? 600 : 400,
                  borderBottom: isActive ? '1.5px solid var(--ink)' : '1.5px solid transparent',
                  paddingBottom: '0.35rem',
                  textDecoration: 'none',
                  transition: 'color 0.25s ease, border-color 0.25s ease',
                }}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>

        <CollectionBrandSelect brands={dynamicBrands} currentSlug={decodedSlug} />
      </div>

      {/* Grid with View Switcher */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--muted)' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '0.75rem' }}>
            No creations currently available in this collection.
          </p>
          <Link href="/" style={{ textDecoration: 'underline', color: 'var(--ink)', fontSize: '0.9rem' }}>
            Browse All Storefront Creations
          </Link>
        </div>
      ) : (
        <ProductCatalogGrid
          products={filteredProducts}
          initialView={4}
          enableCollectionFilter={isSwarovski || decodedSlug === 'swarovski'}
          showPreOrderNotice={isSwarovski || decodedSlug === 'swarovski'}
        />
      )}
    </main>
  );
}
