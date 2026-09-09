import HeroGrid from '@/components/HeroGrid';
import ProductCard from '@/components/ProductCard';
import TornPaper from '@/components/TornPaper';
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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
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
