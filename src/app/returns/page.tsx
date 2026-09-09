export default function ReturnsPage() {
  return (
    <main className="container fade-in" style={{ maxWidth: '800px', paddingTop: '4rem' }}>
      <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Client Services</span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, margin: '0.5rem 0 2rem 0' }}>
        RETURNS &amp; COMPLIMENTS
      </h1>

      <div style={{ lineHeight: '1.8', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem' }}>
        <p>We take pride in the uncompromising quality of our sensory creations.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>Discovery Sampling Guarantee</h2>
        <p>Every full-sized extrait purchase includes a complimentary 2ml sample vial. We invite you to test the sample before unsealing the main presentation box.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>Return Process</h2>
        <p>If the scent does not suit your olfactory signature, return the unopened, original sealed presentation box within 14 days for a full refund or exchange.</p>
      </div>
    </main>
  );
}
