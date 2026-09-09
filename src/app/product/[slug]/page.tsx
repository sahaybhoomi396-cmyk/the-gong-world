import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchProductBySlug } from '@/lib/db';
import ProductDetailClient from './ProductDetailClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const isLowStock = product.stock > 0 && product.stock <= 5;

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
        {/* Left: Product Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3 / 4',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--line)',
            overflow: 'hidden',
          }}
        >
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            style={{ objectFit: 'cover' }}
            priority
            unoptimized
          />
          {product.isNew && (
            <span
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                backgroundColor: '#171412',
                color: '#F7F4EF',
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                padding: '5px 12px',
                textTransform: 'uppercase',
              }}
            >
              ATELIER EXCLUSIVE
            </span>
          )}
          {isLowStock && (
            <span
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                backgroundColor: 'rgba(23, 20, 18, 0.85)',
                color: '#D97706',
                fontSize: '0.62rem',
                letterSpacing: '0.15em',
                padding: '4px 10px',
                textTransform: 'uppercase',
                backdropFilter: 'blur(4px)',
              }}
            >
              Only {product.stock} remaining in atelier
            </span>
          )}
        </div>

        {/* Right: Product Info & Purchase Actions */}
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--muted)' }}>
            {product.brand} — {product.category}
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

          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 400,
              color: 'var(--muted)', /* Quiet price anchoring */
              marginBottom: '2.5rem',
              borderBottom: '1px solid var(--line)',
              paddingBottom: '1.5rem',
            }}
          >
            ₹{product.price.toLocaleString('en-IN')}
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
