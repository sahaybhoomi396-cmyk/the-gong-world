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
            <li><Link href="/" style={{ color: '#A8A29E' }}>Fragrance Extraits</Link></li>
            <li><Link href="/" style={{ color: '#A8A29E' }}>Couture Apparel</Link></li>
            <li><Link href="/" style={{ color: '#A8A29E' }}>Home &amp; Botanical Objects</Link></li>
            <li><Link href="/" style={{ color: '#A8A29E' }}>The Atelier Bespoke</Link></li>
          </ul>
        </div>

        {/* Col 3: Assistance */}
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
            Client Services
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
            <li><Link href="/terms" style={{ color: '#A8A29E' }}>Terms of Service</Link></li>
            <li><Link href="/privacy" style={{ color: '#A8A29E' }}>Privacy Policy</Link></li>
            <li><Link href="/returns" style={{ color: '#A8A29E' }}>Returns &amp; Compliments</Link></li>
            <li><Link href="/admin/login" style={{ color: '#A8A29E' }}>Atelier Staff Portal</Link></li>
          </ul>
        </div>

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
        <span>AETHERLYNX HAUTE PERFUMERY</span>
      </div>
    </footer>
  );
}
