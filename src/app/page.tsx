import Link from 'next/link';
import HeroGrid from '@/components/HeroGrid';
import ProductCard from '@/components/ProductCard';
import TornPaper from '@/components/TornPaper';
import { NewChapterBanner, LimitedEditions, ProductSpotlight, LuxuryCandlesSection } from '@/components/HomeSections';
import CorporateGifts from '@/components/CorporateGifts';
import { fetchAllProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const products = await fetchAllProducts();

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
      <section style={{ margin: '4rem 0' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2.5rem',
            flexWrap: 'wrap',
            paddingBottom: '2.5rem',
            marginBottom: '2.5rem',
            borderBottom: '1px solid var(--line)',
          }}
        >
          {[
            { label: 'Women', href: '/collections/women' },
            { label: 'Men', href: '/collections/men' },
            { label: 'Unisex', href: '/collections/unisex' },
            { label: 'Gifts for Her', href: '/collections/gifts-for-her' },
            { label: 'Gifts for Him', href: '/collections/gifts-for-him' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                textDecoration: 'none',
                color: 'var(--ink)',
                fontSize: '0.8rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                borderBottom: '1px solid var(--line)',
                paddingBottom: '0.35rem',
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {[
            { label: 'Women · Gifts for Her', href: '/collections/gifts-for-her', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop' },
            { label: 'Men · Gifts for Him', href: '/collections/gifts-for-him', img: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop' },
            { label: 'Unisex · Shared Extraits', href: '/collections/unisex', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop' },
          ].map((tile) => (
            <Link key={tile.href} href={tile.href} style={{ textDecoration: 'none', color: 'var(--ink)', textAlign: 'center' }}>
              <div style={{ position: 'relative', aspectRatio: '4 / 5', backgroundColor: '#E9E4DB', overflow: 'hidden' }}>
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

      {/* Luxury Candles */}
      <LuxuryCandlesSection products={products} />

      {/* Large product spotlight */}
      <ProductSpotlight product={products.find((p) => p.category === 'Fragrances') || products[0]} />

      {/* Corporate gifts */}
      <CorporateGifts />

      {/* Featured Products */}
      <section className="product-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Creations</h2>
            <p className="section-subtitle">Limited extraits, garments &amp; botanical objects</p>
          </div>
          <span className="product-count">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'}. Fully considered.
          </span>
        </div>

        <div className="product-grid">
          {products.slice(0, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length > 12 && (
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link
              href="/collections/fragrances"
              style={{
                display: 'inline-block',
                backgroundColor: '#171412',
                color: '#F7F4EF',
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '1.05rem 2.75rem',
              }}
            >
              Explore All {products.length} Creations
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
