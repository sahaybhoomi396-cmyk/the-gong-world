export default function PrivacyPage() {
  return (
    <main className="container fade-in" style={{ maxWidth: '800px', paddingTop: '4rem' }}>
      <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>Client Protection</span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, margin: '0.5rem 0 2rem 0' }}>
        PRIVACY POLICY
      </h1>

      <div style={{ lineHeight: '1.8', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem' }}>
        <p>At THE GONG WORLD, client confidentiality and data security are paramount.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>Data Collection &amp; Use</h2>
        <p>We collect essential delivery and contact details solely to fulfill acquisitions, process secure payments via Razorpay, and communicate order dispatches.</p>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginTop: '1rem' }}>No Third-Party Sharing</h2>
        <p>Your information is never sold, rented, or traded to external marketing agencies.</p>
      </div>
    </main>
  );
}
