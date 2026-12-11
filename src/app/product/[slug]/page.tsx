import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchProductBySlug } from '@/lib/db';
import ProductDetailClient from './ProductDetailClient';
import ProductImageGallery from './ProductImageGallery';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="container fade-in" style={{ paddingTop: '3.5rem' }}>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          marginBottom: '2.5rem',
          fontSize: '0.72rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          textDecoration: 'none',
        }}
      >
        ← Back to Catalog
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '5rem',
          alignItems: 'start',
        }}
      >
        {/* Left: Interactive Multi-Image Gallery */}
        <ProductImageGallery
          name={product.name}
          imageUrl={product.imageUrl}
          images={product.images}
          isNew={product.isNew}
          stock={product.stock}
        />

        {/* Right: Product Info & Purchase Actions */}
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--muted)' }}>
            {product.brand} — {product.category}
            {product.swarovskiCollection ? ` · ${product.swarovskiCollection}` : ''}
            {product.volume ? ` · ${product.volume}` : ''}
          </span>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '3rem',
              fontWeight: 400,
              margin: '0.5rem 0 1rem 0',
              letterSpacing: '0.04em',
              lineHeight: 1.15,
            }}
          >
            {product.name}
          </h1>

          {product.isPreOrder && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem', fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              <span style={{ backgroundColor: '#171412', color: '#F7F4EF', padding: '0.3rem 0.65rem' }}>Pre-Order Only</span>
              {product.discountPercent && (
                <span style={{ backgroundColor: '#B5432E', color: '#FFFFFF', padding: '0.3rem 0.65rem', fontWeight: 600 }}>
                  {product.discountPercent}% Off Retail MRP
                </span>
              )}
            </div>
          )}

          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 400,
              color: 'var(--ink)',
              marginBottom: '2.5rem',
              borderBottom: '1px solid var(--line)',
              paddingBottom: '1.5rem',
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.9rem',
            }}
          >
            <span>₹{product.price.toLocaleString('en-IN')}</span>
            {product.mrp && product.mrp > product.price && (
              <span style={{ fontSize: '1.05rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
                MRP ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '2.5rem', lineHeight: '1.8', color: 'var(--ink)', fontSize: '0.95rem' }}>
            <h3 style={{ fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.75rem' }}>
              Olfactory &amp; Craft Details
            </h3>
            <p style={{ color: 'var(--ink)', lineHeight: '1.75' }}>{product.description}</p>
          </div>

          {/* Interactive Client Component */}
          <ProductDetailClient product={product} />

          {/* Additional details */}
          <div style={{ marginTop: '3.5rem', borderTop: '1px solid var(--line)', paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
            <div>✓ Complimentary insured express dispatch worldwide</div>
            <div>✓ Hand-sealed in signature bronze-foil presentation box</div>
            <div>✓ Includes 2ml discovery vial for risk-free testing</div>
          </div>
        </div>
      </div>
    </main>
  );
}
