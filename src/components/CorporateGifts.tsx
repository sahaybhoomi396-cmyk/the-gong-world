import Link from 'next/link';

const CORPORATE_IMAGE =
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=2400&auto=format&fit=crop';

const WHATSAPP_HREF = `https://wa.me/919834051508?text=${encodeURIComponent(
  "Hi The Gong World! I'm interested in corporate gifting. Could you guide me on options, personalisation and delivery?"
)}`;

/** Corporate gifts: wide image, editorial copy and a contact button */
export default function CorporateGifts() {
  return (
    <section style={{ margin: '6rem 0' }}>
      <div
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          height: 'min(60vh, 520px)',
          minHeight: '260px',
          overflow: 'hidden',
          backgroundColor: '#E9E4DB',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CORPORATE_IMAGE}
          alt="Corporate gifts from The Gong World"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div style={{ textAlign: 'center', maxWidth: '560px', margin: '4rem auto 0', padding: '0 0.5rem' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            letterSpacing: '0.04em',
            margin: 0,
          }}
        >
          Inspiring, scented corporate gifts
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, marginTop: '1.5rem' }}>
          Thank your clients, teams and partners with gifts from The Gong World, crafted from our
          fragrances, crystal jewellery and bespoke gift trunks. An exclusive service with a range of delivery
          and personalisation options.
        </p>
        <p style={{ color: 'var(--ink)', fontSize: '0.95rem', marginTop: '1.5rem' }}>
          Call or WhatsApp +91 98340 51508 and let us be your guide.
        </p>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            marginTop: '2rem',
            color: 'var(--ink)',
            textDecoration: 'none',
            fontSize: '0.78rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            border: '1px solid var(--ink)',
            padding: '1rem 2.75rem',
          }}
        >
          Contact us
        </a>
        <div style={{ marginTop: '2rem' }}>
          <Link href="/gifting-edit" style={{ color: 'var(--muted)', fontSize: '0.8rem', textDecoration: 'underline' }}>
            Or build a custom gift trunk
          </Link>
        </div>
      </div>
    </section>
  );
}
