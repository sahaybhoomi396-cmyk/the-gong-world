import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        backgroundColor: '#171412',
        color: '#F7F4EF',
        padding: '5rem 1.5rem 3rem 1.5rem',
        marginTop: '6rem',
      }}
    >
      {/* Service Promises Strip */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto 4rem auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(247, 244, 239, 0.12)',
        }}
      >
        {[
          { title: 'Private Appointment', text: 'Book a one-to-one fragrance consultation via WhatsApp', href: 'https://wa.me/919834051508?text=Hi!%20I%27d%20like%20to%20book%20a%20private%20appointment.' },
          { title: 'Signature Packaging', text: 'Every order arrives in our hand-finished presentation box', href: '/gifting-edit' },
          { title: 'Free Delivery & Returns', text: 'Complimentary insured shipping and returns within 30 days', href: '/returns' },
        ].map((s) => (
          <Link key={s.title} href={s.href} style={{ color: '#F7F4EF', textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <span>
              <span style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>{s.title}</span>
              <span style={{ display: 'block', fontSize: '0.78rem', color: '#A8A29E', lineHeight: 1.5 }}>{s.text}</span>
            </span>
            <span aria-hidden="true">›</span>
          </Link>
        ))}
      </div>

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          paddingBottom: '4rem',
          borderBottom: '1px solid rgba(247, 244, 239, 0.12)',
        }}
      >
        {/* Col 1: Brand */}
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              letterSpacing: '0.2em',
              margin: '0 0 1rem 0',
              fontWeight: 400,
            }}
          >
            THE GONG WORLD
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#A8A29E', lineHeight: '1.6', maxWidth: '280px' }}>
            Sensory architecture &amp; haute perfumery. Crafted for discerning collectors worldwide.
          </p>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              color: '#D97706',
            }}
          >
            Collections
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
            <li><Link href="/collections/women" style={{ color: '#A8A29E' }}>Women</Link></li>
            <li><Link href="/collections/men" style={{ color: '#A8A29E' }}>Men</Link></li>
            <li><Link href="/collections/unisex" style={{ color: '#A8A29E' }}>Unisex</Link></li>
            <li><Link href="/collections/gifts-for-her" style={{ color: '#A8A29E' }}>Gifts for Her</Link></li>
            <li><Link href="/collections/gifts-for-him" style={{ color: '#A8A29E' }}>Gifts for Him</Link></li>
            <li><Link href="/collections/fragrances" style={{ color: '#A8A29E' }}>Fragrance Extraits</Link></li>
            <li><Link href="/collections/swarovski-jewellery" style={{ color: '#A8A29E' }}>Swarovski Jewellery</Link></li>
            <li><Link href="/collections/victorias-secret-lingerie" style={{ color: '#A8A29E' }}>Victoria&apos;s Secret Lingerie</Link></li>
            <li><Link href="/collections/luxury-candles" style={{ color: '#A8A29E' }}>Luxury Candles</Link></li>
            <li><Link href="/collections/apparel" style={{ color: '#A8A29E' }}>Couture Apparel</Link></li>
            <li><Link href="/gifting-edit" style={{ color: '#A8A29E' }}>The Gifting Edit</Link></li>
          </ul>
        </div>

        {/* Cols 3-5: Practical information, Services, Legal */}
        {[
          {
            title: 'Practical Information',
            links: [
              { label: 'Shipping & Delivery', href: '/returns' },
              { label: 'Return an Item', href: '/returns' },
              { label: 'Help & Orders on WhatsApp', href: 'https://wa.me/919834051508' },
            ],
          },
          {
            title: 'Services',
            links: [
              { label: 'Services for Professionals', href: '/services-for-professionals' },
              { label: 'The Gifting Edit', href: '/gifting-edit' },
              { label: 'Gifts for Her', href: '/collections/gifts-for-her' },
              { label: 'Gifts for Him', href: '/collections/gifts-for-him' },
              { label: 'Corporate Gifts', href: '/corporate-gifts' },
            ],
          },
          {
            title: 'Legal',
            links: [
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Atelier Staff Portal', href: '/admin/login' },
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <h3
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                color: '#D97706',
              }}
            >
              {col.title}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('http') ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" style={{ color: '#A8A29E' }}>{l.label}</a>
                  ) : (
                    <Link href={l.href} style={{ color: '#A8A29E' }}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Col 4: Newsletter */}
        <div>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              color: '#D97706',
            }}
          >
            The Dispatch
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#A8A29E', marginBottom: '1rem' }}>
            Receive private invitations to limited edition releases.
          </p>
          <div style={{ display: 'flex', border: '1px solid rgba(247, 244, 239, 0.2)' }}>
            <input
              type="email"
              placeholder="Your email address"
              style={{
                background: 'none',
                border: 'none',
                padding: '0.75rem 1rem',
                color: '#F7F4EF',
                fontSize: '0.8rem',
                flex: 1,
                outline: 'none',
              }}
            />
            <button
              style={{
                background: '#F7F4EF',
                color: '#171412',
                border: 'none',
                padding: '0 1.25rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '2rem auto 0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.75rem',
          color: '#78716C',
        }}
      >
        <span>© {new Date().getFullYear()} THE GONG WORLD. ALL RIGHTS RESERVED.</span>
        <span style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <span>Follow Us</span>
          <a href="https://instagram.com/thegongworld" target="_blank" rel="noopener noreferrer" style={{ color: '#F7F4EF' }}>Instagram</a>
          <a href="https://wa.me/919834051508" target="_blank" rel="noopener noreferrer" style={{ color: '#F7F4EF' }}>WhatsApp</a>
        </span>
        <span>AETHERLYNX HAUTE PERFUMERY</span>
      </div>
    </footer>
  );
}
