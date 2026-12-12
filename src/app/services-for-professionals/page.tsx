import Link from 'next/link';

export const metadata = {
  title: 'Services for Professionals — The Gong World',
  description:
    'The Gong World partners with luxury hotels, gourmet restaurants, wellness sanctuaries, and corporate houses to craft an unforgettable olfactory signature.',
};

const WHATSAPP_INQUIRY = `https://wa.me/919834051508?text=${encodeURIComponent(
  "Hi The Gong World! I'm inquiring about Services for Professionals (Hospitality / Restaurants / Corporate Gifting)."
)}`;

const SPACES = [
  {
    eyebrow: 'Common Spaces, Reception & Bar',
    title: 'An Unforgettable First Impression',
    body: 'Prestigious establishments select The Gong World scents as part of their architectural identity. From grand reception desks to marble bars and velvet lounges, our extraits and sculptural candles create an intimate olfactory journey the moment guests arrive.',
    image: '/professionals/common-spaces.jpg',
    alt: 'The Gong World candles illuminating a luxury hotel reception and cocktail bar',
  },
  {
    eyebrow: 'In Bedrooms & Private Suites',
    title: 'Thoughtful Bedside Rituals',
    body: "The Gong World's excellence shines through quiet attention to detail. Placed on a travertine nightstand or presented inside a custom turndown keepsake, a Petite Bougie or signature scent creates warmth and lasting memory in every suite.",
    image: '/professionals/bedroom-suite.jpg',
    alt: 'The Gong World Rose Gold Crest candle on a boutique hotel suite nightstand',
  },
  {
    eyebrow: 'In the Bathroom',
    title: 'A Realm of Quiet Refinement',
    body: 'Placed beside marble basins and soaking tubs, our botanical extraits, apothecary mists, and hand-poured vessels elevate everyday rituals into restorative sanctuary moments for discerning guests.',
    image: '/collections/gifts-for-him.jpg',
    alt: 'Luxury apothecary and botanical bathroom amenities on stone',
  },
  {
    eyebrow: 'At the Gourmet Restaurant',
    title: 'Warmth at the Table',
    body: 'Iconic The Gong World candles welcome guests with understated glow and comforting ambiance. Renowned dining rooms select a signature house scent that complements culinary artistry without overpowering the palate.',
    image: '/professionals/restaurant-table.jpg',
    alt: 'The Gong World candle glowing on an intimate gourmet restaurant table',
  },
  {
    eyebrow: 'Outdoors & Courtyards',
    title: 'Effortless Open-Air Diffusion',
    body: 'Multi-wick statement vessels and concentrated botanical blends carry the olfactory presence required for garden terraces, heritage courtyards, and private sunset gatherings.',
    image: '/professionals/courtyard-candles.jpg',
    alt: 'Candlelit terrace courtyard floral arch',
  },
  {
    eyebrow: 'In Wellness Spaces',
    title: 'Sanctuaries for Every Sensescape',
    body: 'There is a scent and vessel suited for even the most tranquil spa, indoor pool, or private members atelier — calibrated for subtle stillness and restorative calm.',
    image: '/professionals/spa-wellness.jpg',
    alt: 'The Gong World candles glowing beside a luxury architectural spa pool',
  },
];

export default function ServicesForProfessionalsPage() {
  return (
    <main className="fade-in">
      {/* Full-Bleed Hero Showcase */}
      <section
        style={{
          position: 'relative',
          width: '100%',
          height: 'min(72vh, 620px)',
          minHeight: '380px',
          overflow: 'hidden',
          backgroundColor: '#171412',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/professionals/hero-baroque.jpg"
          alt="The Gong World Candles in a Grand Historic Salon"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(23, 20, 18, 0.72), rgba(23, 20, 18, 0.25))',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            height: '100%',
            maxWidth: '900px',
            margin: '0 auto',
            padding: '0 1.5rem 3.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            textAlign: 'center',
            color: '#F7F4EF',
          }}
        >
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.26em', textTransform: 'uppercase', color: '#D7B98E', marginBottom: '0.85rem' }}>
            The Gong World · Hospitality &amp; Bespoke
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              letterSpacing: '0.06em',
              lineHeight: 1.12,
              margin: 0,
            }}
          >
            Services for Professionals
          </h1>
          <p style={{ maxWidth: '640px', marginTop: '1.15rem', fontSize: '0.98rem', lineHeight: 1.75, color: 'rgba(247, 244, 239, 0.9)' }}>
            The Gong World partners with prestigious hotels, gourmet restaurants, and private establishments to offer distinctive scents that elevate every guest encounter.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '5rem' }}>
        {/* Lead Editorial Intro */}
        <section style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 5.5rem auto' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Luxury Hotels &amp; Gourmet Restaurants
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(1.9rem, 3.8vw, 2.8rem)',
              letterSpacing: '0.04em',
              margin: '0.85rem 0 1.25rem 0',
            }}
          >
            Curated Olfactory Architecture for Hospitality
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.85 }}>
            The Gong World (TGW) offers professionals an extensive collection of sculptural scented candles, artisanal extraits, and bespoke presentation trunks designed to define your establishment&apos;s signature atmosphere across every room.
          </p>
        </section>

        {/* Alternating Space-by-Space Editorial Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5.5rem' }}>
          {SPACES.map((space, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <section
                key={space.eyebrow}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '3.5rem',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    order: reverse ? 2 : 1,
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    border: '1px solid var(--line)',
                    backgroundColor: '#EFECE6',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={space.image}
                    alt={space.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div style={{ order: reverse ? 1 : 2, padding: '0.5rem 0' }}>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
                    {space.eyebrow}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                      margin: '0.75rem 0 1.25rem 0',
                      letterSpacing: '0.03em',
                    }}
                  >
                    {space.title}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.85, maxWidth: '500px' }}>
                    {space.body}
                  </p>
                </div>
              </section>
            );
          })}
        </div>

        {/* Corporate Gifts & Quotations Band */}
        <section
          style={{
            marginTop: '6.5rem',
            padding: '4.5rem 2.5rem',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--line)',
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
            Corporate Gifts &amp; Private Client Services
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(1.9rem, 3.8vw, 2.8rem)',
              margin: '0.85rem auto 1.25rem auto',
              maxWidth: '640px',
            }}
          >
            Bespoke Corporate Gifting &amp; Custom Trunks
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto 2.25rem auto' }}>
            Express gratitude to your teams, VIP guests, or partners with curated scented candles, fine fragrances, and bespoke leatherette trunks — including our exclusive Aetherlynx × Aditya Birla Capital Cards and wax-sealed personalized cards on quotation.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a
              href={WHATSAPP_INQUIRY}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-ink)',
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '1.05rem 2.5rem',
              }}
            >
              Request Trade &amp; Corporate Quote
            </a>
            <Link
              href="/gifting-edit"
              style={{
                display: 'inline-block',
                border: '1px solid var(--ink)',
                color: 'var(--ink)',
                textDecoration: 'none',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '1.05rem 2.25rem',
              }}
            >
              Open Trunk Builder
            </Link>
          </div>
        </section>

        {/* Subtle Brand Service Guarantees */}
        <section
          style={{
            marginTop: '4.5rem',
            paddingTop: '3rem',
            borderTop: '1px solid var(--line)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2.5rem',
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Complimentary Insured Shipping
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
              White-glove insured dispatch across India for hospitality and private orders.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Bespoke Personalization
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
              Custom calligraphy parchment notes, ribbon monogramming &amp; curated gift trunks on quotation.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Returns &amp; Concierge Support
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
              Dedicated support at +91 98340 51508 so every installation and gift arrives flawlessly.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
