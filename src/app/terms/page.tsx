export default function TermsPage() {
  return (
    <main className="container fade-in" style={{ maxWidth: '800px', paddingTop: '4rem' }}>
      <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Legal Charter</span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, margin: '0.5rem 0 2rem 0' }}>
        TERMS OF SERVICE
      </h1>

      <div style={{ lineHeight: '1.8', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem' }}>
        <p>Welcome to THE GONG WORLD. By accessing or acquiring items through our digital atelier, you agree to comply with and be bound by the following terms and conditions.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>1. Artisanal Creations &amp; Editions</h2>
        <p>All perfumes, extraits, and apparel pieces are produced in limited batches. Minor variations in vessel texture or natural extrait coloration reflect authentic hand-craftsmanship.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>2. Pricing &amp; Acquisition</h2>
        <p>Prices are listed in Indian Rupees (INR) and include applicable taxes. We reserve the right to modify pricing or withdraw items from the catalog without prior notice.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>3. Intellectual Property</h2>
        <p>The Gong World name, logo, sensory formulations, and editorial photography are exclusive property of AetherLynx Haute Perfumery.</p>
      </div>
    </main>
  );
}
