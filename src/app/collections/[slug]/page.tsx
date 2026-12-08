import React from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { fetchAllProducts } from '@/lib/db';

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

  // Filter by audience, fragrances, luxury candles, or matching brand/category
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
  };

  const collectionTitle =
    titleMap[decodedSlug] ||
    slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const dynamicBrands = Array.from(new Set(allProducts.map((p) => p.brand).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b)
  );

  const filterTabs = [
    { label: 'All Collections', href: '/' },
    { label: 'Women', href: '/collections/women', key: 'women' },
    { label: 'Men', href: '/collections/men', key: 'men' },
    { label: 'Unisex', href: '/collections/unisex', key: 'unisex' },
    { label: 'Gifts for Her', href: '/collections/gifts-for-her', key: 'gifts-for-her' },
    { label: 'Gifts for Him', href: '/collections/gifts-for-him', key: 'gifts-for-him' },
    { label: 'Fragrances', href: '/collections/fragrances', key: 'fragrances' },
    { label: 'Designer Perfume', href: '/collections/designer-perfume', key: 'designer-perfume' },
    { label: 'Niche Perfume', href: '/collections/niche-perfume', key: 'niche-perfume' },
    { label: 'Luxury Perfume', href: '/collections/luxury-perfume', key: 'luxury-perfume' },
    { label: 'Middle Eastern', href: '/collections/middle-eastern-perfume', key: 'middle-eastern-perfume' },
    { label: 'Luxury Candles', href: '/collections/luxury-candles', key: 'luxury-candles' },
    { label: 'Apparel', href: '/collections/apparel', key: 'apparel' },
    ...dynamicBrands.map((brand) => {
      const bSlug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { label: brand, href: `/collections/${bSlug}`, key: bSlug };
    }),
  ];

  return (
    <main className="container fade-in" style={{ paddingTop: '4rem' }}>
      {/* Title block sit alone in generous isolated whitespace */}
      <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '3.5rem', marginBottom: '4rem' }}>
        <Link
          href="/"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            textDecoration: 'none',
            display: 'inline-block',
            marginBottom: '1.5rem',
          }}
        >
          ← Main Storefront
        </Link>

        <span style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Curated Collection
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3.2rem',
            fontWeight: 400,
            margin: '0.75rem 0 0 0',
            letterSpacing: '0.08em',
            lineHeight: 1.15,
          }}
        >
          {collectionTitle}
        </h1>

        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: '1rem' }}>
          {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}. Fully considered.
        </p>
      </div>

      {/* Restrained Editorial Filter Bar */}
      <div
        style={{
          display: 'flex',
          gap: '2.5rem',
          flexWrap: 'wrap',
          marginBottom: '4rem',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '1.25rem',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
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
                borderBottom: isActive ? '2px solid var(--ink)' : '2px solid transparent',
                paddingBottom: '1.25rem',
                marginBottom: '-1.25rem',
                textDecoration: 'none',
                transition: 'color 0.3s ease, border-color 0.3s ease',
              }}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Grid */}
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
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
