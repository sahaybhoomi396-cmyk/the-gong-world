import Link from 'next/link';
import type { Product } from '@/lib/db';
import ProductCatalogGrid from './ProductCatalogGrid';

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
        backgroundColor: 'var(--tile-bg)',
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

export function isCandleProduct(p: Product): boolean {
  const cat = p.category.toLowerCase();
  const hCat = (p.hamperCategory || '').toLowerCase();
  const nm = p.name.toLowerCase();
  return cat.includes('candle') || hCat === 'candle' || nm.includes('candle') || cat === 'home & object';
}

/** "The limited editions" – three large tiles from Louis Vuitton, Chanel, and Amouage */
export function LimitedEditions({ products }: { products: Product[] }) {
  const nonCandleProducts = products.filter((p) => !isCandleProduct(p));
  const findBrandPick = (preferredSlug: string, brandMatcher: RegExp) =>
    nonCandleProducts.find((p) => p.slug === preferredSlug) ||
    nonCandleProducts.find((p) => brandMatcher.test(p.brand || '') && !p.imageUrl.includes('unsplash'));

  const curatedPicks = [
    findBrandPick('louis-vuitton-imagination-eau-de-parfum', /louis vuitton/i),
    findBrandPick('chanel-n-5-eau-de-parfum', /^chanel$/i),
    findBrandPick('amouage-guidance-46-extrait', /^amouage$/i),
  ].filter((p): p is Product => Boolean(p));

  const picks = curatedPicks.length >= 3
    ? curatedPicks.slice(0, 3)
    : [
        ...curatedPicks,
        ...nonCandleProducts.filter((p) => !curatedPicks.some((c) => c.id === p.id)),
      ].slice(0, 3);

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
        Signature extraits and icons from Louis Vuitton, Chanel, and Amouage.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        {picks.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} style={{ textDecoration: 'none', color: 'var(--ink)' }}>
            <div style={{ aspectRatio: '4 / 5', backgroundColor: 'var(--photo-frame)', overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.imageUrl}
                alt={`${p.brand} ${p.name}`}
                referrerPolicy="no-referrer"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div
              style={{
                marginTop: '1.15rem',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              {p.brand}
            </div>
            <div style={{ marginTop: '0.3rem', fontSize: '0.92rem' }}>{p.name}</div>
            <div style={{ marginTop: '0.3rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
              {p.volume ? `${p.volume} · ` : 'Limited edition · '}
              {formatPrice(p.price)}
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
        backgroundColor: 'var(--surface-alt)',
        border: '1px solid var(--line)',
      }}
    >
      <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', backgroundColor: 'var(--photo-frame)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          {product.category}{product.volume ? ` · ${product.volume}` : ''}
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
            backgroundColor: 'var(--btn-bg)',
            color: 'var(--btn-ink)',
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

function EditorialCategoryShowcase({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  products,
  background = 'var(--surface-alt)',
  enableCollectionFilter = false,
  showViewSwitcher = false,
  showPreOrderNotice = false,
  maxItemsInAllCollection = 8,
}: {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  products: Product[];
  background?: string;
  enableCollectionFilter?: boolean;
  showViewSwitcher?: boolean;
  showPreOrderNotice?: boolean;
  maxItemsInAllCollection?: number;
}) {
  if (products.length === 0) return null;

  return (
    <section style={{ margin: '5.5rem 0', padding: '4rem 2rem', backgroundColor: background, border: '1px solid var(--line)' }}>
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
        <span style={{ fontSize: '0.72rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          {eyebrow}
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.9rem, 4vw, 2.9rem)',
            letterSpacing: '0.05em',
            margin: '0.7rem 0 0.9rem',
          }}
        >
          {title}
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.75 }}>
          {description}
        </p>
      </div>

      <ProductCatalogGrid
        products={products}
        initialView={4}
        showViewSwitcher={showViewSwitcher}
        enableCollectionFilter={enableCollectionFilter}
        showPreOrderNotice={showPreOrderNotice}
        maxItemsInAllCollection={maxItemsInAllCollection}
      />

      <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
        <Link
          href={ctaHref}
          style={{
            display: 'inline-block',
            backgroundColor: 'var(--btn-bg)',
            color: 'var(--btn-ink)',
            textDecoration: 'none',
            fontSize: '0.74rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            padding: '1rem 2.5rem',
          }}
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}

export function SwarovskiShowcase({ products }: { products: Product[] }) {
  const items = products.filter(
    (p) =>
      p.category.toLowerCase().includes('swarovski') ||
      p.brand.toLowerCase().includes('swarovski') ||
      (p.hamperCategory || '').toLowerCase() === 'jewellery'
  );
  return (
    <EditorialCategoryShowcase
      eyebrow="Crystal Haute Joaillerie · Pre-Order Only"
      title="Swarovski Jewellery"
      description="Explore iconic Swarovski collections — from Ariana Grande x Swarovski & Millenia to Gema, Constella, Matrix & Swan — exclusively by Pre-Order at 20% to 30% below official MRP."
      ctaLabel={`Explore All ${items.length} Swarovski Pre-Order Pieces`}
      ctaHref="/collections/swarovski-jewellery"
      products={items}
      enableCollectionFilter={true}
      showViewSwitcher={true}
      showPreOrderNotice={true}
      maxItemsInAllCollection={8}
    />
  );
}

export function VictoriasSecretShowcase({ products }: { products: Product[] }) {
  const items = products.filter(
    (p) =>
      p.category.toLowerCase().includes('lingerie') ||
      p.brand.toLowerCase().includes('victoria') ||
      (p.hamperCategory || '').toLowerCase() === 'lingerie'
  );
  return (
    <EditorialCategoryShowcase
      eyebrow="Silk & Chantilly Atelier"
      title="Victoria's Secret Lingerie"
      description="Sculpted Chantilly lace corsets, espresso silk-satin kimono robes, and bias-cut slips curated for intimate keepsakes and bespoke trunks."
      ctaLabel="Explore Victoria's Secret Lingerie"
      ctaHref="/collections/victorias-secret-lingerie"
      products={items}
      background="var(--bg)"
    />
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
    desc: 'Small-batch botanical extraits macerated in apothecary glass and finished with archival gold-stamped seals.',
    img: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop',
    href: '/collections/fragrances',
  },
  {
    title: 'SERVICES FOR PROFESSIONALS',
    desc: 'The Gong World partners with prestigious hotels, gourmet restaurants, wellness spaces, and corporate houses to craft unforgettable scent identities.',
    img: '/professionals/hospitality-atelier.jpg',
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
                aspectRatio: '4 / 5',
                overflow: 'hidden',
                backgroundColor: 'var(--tile-bg)',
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

