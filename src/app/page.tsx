import Link from 'next/link';
import HeroGrid from '@/components/HeroGrid';
import TornPaper from '@/components/TornPaper';
import ProductCatalogGrid from '@/components/ProductCatalogGrid';
import TrunkBuilderSection from '@/components/TrunkBuilderSection';
import {
  NewChapterBanner,
  LimitedEditions,
  ProductSpotlight,
  SwarovskiShowcase,
  VictoriasSecretShowcase,
  MaisonPillars,
  isCandleProduct,
} from '@/components/HomeSections';
import CorporateGifts from '@/components/CorporateGifts';
import { fetchAllProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const products = await fetchAllProducts();
  const homepageProducts = products.filter((p) => !isCandleProduct(p));

  return (
    <main className="container">
      {/* Hero Section */}
      <HeroGrid />

      <TornPaper />

      {/* Brand Statement */}
      <section className="brand-section">
        <span className="brand-subtitle">Sensory Architecture</span>
        <h1 className="brand-title">Curated Olfactory &amp; Tactile Art</h1>
        <p className="brand-desc">
          Crafted at the intersection of artisanal perfumery and avant-garde fashion design.
          Each creation is a sanctuary of scent and silhouette.
        </p>
      </section>

      {/* Men, Women, Unisex & Gift Bifurcation */}
      <section style={{ margin: '1.25rem 0 3.5rem 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
          {[
            { label: 'Women · Gifts for Her', href: '/collections/gifts-for-her', img: '/collections/gifts-for-her.jpg' },
            { label: 'Men · Gifts for Him', href: '/collections/gifts-for-him', img: '/collections/gifts-for-him.jpg' },
            { label: 'Unisex · Shared Extraits', href: '/collections/unisex', img: '/collections/unisex.png' },
          ].map((tile) => (
            <Link key={tile.href} href={tile.href} style={{ textDecoration: 'none', color: 'var(--ink)', textAlign: 'center' }}>
              <div style={{ position: 'relative', aspectRatio: '4 / 5', backgroundColor: 'var(--tile-bg)', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tile.img} alt={tile.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ display: 'inline-block', marginTop: '1.25rem', fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase', borderBottom: '1px solid var(--ink)', paddingBottom: '0.25rem' }}>
                {tile.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* New Chapter – full-bleed editorial banner */}
      <NewChapterBanner />

      {/* The limited editions */}
      <LimitedEditions products={products} />

      {/* Swarovski Jewellery Collection */}
      <SwarovskiShowcase products={products} />

      {/* Victoria's Secret Lingerie Collection */}
      <VictoriasSecretShowcase products={products} />

      {/* Bespoke Trunk Builder Section */}
      <TrunkBuilderSection products={products} />

      {/* Large product spotlight */}
      <ProductSpotlight
        product={
          products.find((p) => p.slug === 'amouage-reflection-man-eau-de-parfum') ||
          products.find((p) => p.slug === 'chanel-coco-mademoiselle-eau-de-parfum') ||
          homepageProducts.find((p) => p.category.toLowerCase().includes('perfume')) ||
          homepageProducts[0]
        }
      />

      {/* Trudon-inspired 3-Column Maison Pillars */}
      <MaisonPillars />

      {/* Corporate gifts */}
      <CorporateGifts />

      {/* Featured Products */}
      <section className="product-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Creations</h2>
            <p className="section-subtitle">Fine extraits with bottle volumes (ml), Swarovski crystal &amp; Victoria&apos;s Secret lingerie</p>
          </div>
          <span className="product-count">
            {homepageProducts.length} {homepageProducts.length === 1 ? 'piece' : 'pieces'}. Fully considered.
          </span>
        </div>

        <ProductCatalogGrid products={homepageProducts.slice(0, 24)} initialView={4} />

        {homepageProducts.length > 24 && (
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link
              href="/collections/fragrances"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-ink)',
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '1.05rem 2.75rem',
              }}
            >
              Explore All {homepageProducts.length} Creations
            </Link>
          </div>
        )}
      </section>

      {/* Editorial Banner */}
      <section className="editorial-banner">
        <div>
          <span className="editorial-tag">The Atelier</span>
          <h3 className="editorial-title">Personalized Fragrance Consultations</h3>
          <p className="editorial-desc">
            Reserve a private session with our master nose to compose a custom bespoke fragrance signature.
          </p>
        </div>
        <button className="editorial-btn">
          Book Consultation
        </button>
      </section>
    </main>
  );
}
