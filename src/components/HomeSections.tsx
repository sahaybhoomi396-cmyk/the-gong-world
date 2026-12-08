import Link from 'next/link';
import type { Product } from '@/lib/db';

const CHAPTER_IMAGE = '/new-chapter.jpg';

const formatPrice = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Full-bleed editorial banner: "A New Chapter of The Gong World" */
export function NewChapterBanner() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100vw',
        height: 'min(85vh, 760px)',
        minHeight: '420px',
        margin: '5rem 0 5rem calc(50% - 50vw)',
        overflow: 'hidden',
        backgroundColor: '#E9E4DB',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CHAPTER_IMAGE}
        alt="A new chapter of The Gong World"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(23, 20, 18, 0.35)' }} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#FFFFFF',
          padding: '0 1.5rem',
        }}
      >
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          The Gong World
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.15,
            letterSpacing: '0.04em',
            maxWidth: '720px',
            margin: 0,
          }}
        >
          A New Chapter of The Gong World
        </h2>
        <Link
          href="/collections/fragrances"
          style={{
            marginTop: '2.5rem',
            color: '#FFFFFF',
            textDecoration: 'none',
            fontSize: '0.78rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            border: '1px solid #FFFFFF',
            padding: '1rem 2.5rem',
          }}
        >
          Discover
        </Link>
      </div>
    </section>
  );
}

/** "The limited editions" – three large tiles */
export function LimitedEditions({ products }: { products: Product[] }) {
  const picks = [...products.filter((p) => p.isNew), ...products.filter((p) => !p.isNew)].slice(0, 3);
  if (picks.length === 0) return null;

  return (
    <section style={{ textAlign: 'center', margin: '6rem 0' }}>
      <span style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)' }}>
        The limited editions
      </span>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          letterSpacing: '0.05em',
          margin: '0.75rem 0 1rem',
        }}
      >
        Exceptional gifts
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 3.5rem', lineHeight: 1.7 }}>
        Discover the exceptional creations made exclusively for an extraordinary season.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        {picks.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} style={{ textDecoration: 'none', color: 'var(--ink)' }}>
            <div style={{ aspectRatio: '3 / 4', backgroundColor: '#EFECE6', overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ marginTop: '1.25rem', fontSize: '0.9rem' }}>{p.name}</div>
            <div style={{ marginTop: '0.3rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
              Limited edition · {formatPrice(p.price)}
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/collections/fragrances"
        style={{
          display: 'inline-block',
          marginTop: '3.5rem',
          color: 'var(--ink)',
          textDecoration: 'none',
          fontSize: '0.78rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          borderBottom: '1px solid var(--ink)',
          paddingBottom: '0.3rem',
        }}
      >
        Discover the selection
      </Link>
    </section>
  );
}

/** Large single-product spotlight: big image + editorial details */
export function ProductSpotlight({ product }: { product?: Product }) {
  if (!product) return null;

  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        alignItems: 'center',
        gap: '3rem',
        margin: '6rem 0',
        backgroundColor: '#F2EFEA',
      }}
    >
      <div style={{ aspectRatio: '1 / 1', overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          {product.category}
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            margin: '1rem 0',
          }}
        >
          {product.name}
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '380px', margin: '0 auto' }}>
          {product.description}
        </p>
        <div style={{ margin: '1.5rem 0', fontSize: '1rem' }}>{formatPrice(product.price)}</div>
        <Link
          href={`/product/${product.slug}`}
          style={{
            display: 'inline-block',
            backgroundColor: '#171412',
            color: '#F7F4EF',
            textDecoration: 'none',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            padding: '1rem 2.5rem',
          }}
        >
          Discover
        </Link>
      </div>
    </section>
  );
}

/** Editorial Luxury Candles showcase section */
export function LuxuryCandlesSection({ products }: { products: Product[] }) {
  const candleProducts = products.filter((p) => {
    const cat = p.category.toLowerCase();
    const hCat = (p.hamperCategory || '').toLowerCase();
    const nm = p.name.toLowerCase();
    return cat.includes('candle') || hCat === 'candle' || nm.includes('candle') || cat === 'home & object';
  });

  const featured = candleProducts.slice(0, 3);

  return (
    <section style={{ margin: '6rem 0', padding: '4.5rem 2rem', backgroundColor: '#F2EFEA', border: '1px solid var(--line)' }}>
      <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 3rem auto' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Home Fragrance &amp; Objects
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            letterSpacing: '0.05em',
            margin: '0.75rem 0 1rem',
          }}
        >
          Luxury Candles
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.75 }}>
          Hand-poured botanical wax candles and sculptural scented vessels designed to linger long after dusk.
        </p>
      </div>

      {/* Hero Editorial Shot of the 4-Candle Collection */}
      <div style={{ maxWidth: '1100px', margin: '0 auto 3rem auto', aspectRatio: '4 / 3', maxHeight: '640px', overflow: 'hidden', border: '1px solid var(--line)', backgroundColor: '#E9E4DB' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/candles/gong-world-candle-collection.jpg"
          alt="The Gong World Luxury Scented Candle Collection"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
        />
      </div>

      {featured.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              style={{ textDecoration: 'none', color: 'var(--ink)', backgroundColor: '#FFFFFF', border: '1px solid var(--line)' }}
            >
              <div style={{ aspectRatio: '4 / 5', backgroundColor: '#EFECE6', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                  {p.brand}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginTop: '0.35rem' }}>
                  {p.name}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.35rem' }}>
                  {formatPrice(p.price)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link
          href="/collections/luxury-candles"
          style={{
            display: 'inline-block',
            backgroundColor: '#171412',
            color: '#F7F4EF',
            textDecoration: 'none',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            padding: '1rem 2.5rem',
          }}
        >
          Explore Luxury Candles
        </Link>
      </div>
    </section>
  );
}

const MAISON_PILLARS = [
  {
    title: 'THE HERITAGE',
    desc: 'Born at the crossroads of rare Eastern botanicals and European haute parfumerie. Explore the story and philosophy of The Gong World.',
    img: '/new-chapter.jpg',
    href: '/collections/the-gong-world',
  },
  {
    title: 'KNOW-HOW',
    desc: 'From hand-poured botanical wax candles in gold-leaf vessels to small-batch extraits matured in glass.',
    img: '/candles/gong-world-candle-collection.jpg',
    href: '/collections/luxury-candles',
  },
  {
    title: 'SERVICES FOR PROFESSIONALS',
    desc: 'The Gong World partners with prestigious hotels, gourmet restaurants, wellness spaces, and corporate houses to craft unforgettable scent identities.',
    img: '/professionals/hero-baroque.jpg',
    href: '/services-for-professionals',
  },
];

/** Trudon-inspired 3-column editorial pillars: Heritage, Know-How, Bespoke & Corporate */
export function MaisonPillars() {
  return (
    <section style={{ margin: '6rem 0' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2.5rem',
        }}
      >
        {MAISON_PILLARS.map((item) => (
          <div
            key={item.title}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <Link
              href={item.href}
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                overflow: 'hidden',
                backgroundColor: '#EFECE6',
                display: 'block',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Link>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                margin: '1.75rem 0 0.75rem 0',
                color: 'var(--ink)',
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--muted)',
                lineHeight: 1.65,
                maxWidth: '320px',
                margin: '0 0 1.75rem 0',
                flex: 1,
              }}
            >
              {item.desc}
            </p>

            <Link
              href={item.href}
              style={{
                display: 'inline-block',
                border: '1px solid var(--ink)',
                color: 'var(--ink)',
                textDecoration: 'none',
                fontSize: '0.72rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '0.85rem 2.25rem',
              }}
            >
              Discover
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

