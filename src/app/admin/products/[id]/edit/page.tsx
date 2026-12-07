'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import ImageUploader from '@/components/ImageUploader';

const BRAND_OPTIONS = ['The Gong World', 'Chanel', 'Diptyque', 'Valentino', 'YSL', 'AetherLynx Couture', 'Custom Brand...'];

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Fragrances');
  const [brand, setBrand] = useState('The Gong World');
  const [customBrand, setCustomBrand] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState('10');
  const [isNew, setIsNew] = useState(false);
  const [hamperEligible, setHamperEligible] = useState(true);
  const [hamperCategory, setHamperCategory] = useState('Perfume');
  const [giftFor, setGiftFor] = useState('Both');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`/api/products/${id}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setName(data.name || '');
        setSlug(data.slug || '');
        setPrice(String(data.price || ''));
        setCategory(data.category || 'Fragrances');

        if (BRAND_OPTIONS.includes(data.brand)) {
          setBrand(data.brand);
        } else {
          setBrand('Custom Brand...');
          setCustomBrand(data.brand || '');
        }

        setDescription(data.description || '');
        setImageUrl(data.imageUrl || '');
        setStock(String(data.stock ?? 10));
        setIsNew(Boolean(data.isNew));
        setHamperEligible(data.hamperEligible ?? true);
        setHamperCategory(data.hamperCategory || 'Perfume');
        setGiftFor(data.giftFor || 'Both');
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const finalBrand = brand === 'Custom Brand...' ? (customBrand || 'The Gong World') : brand;

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug,
          price: Number(price),
          category,
          brand: finalBrand,
          description,
          imageUrl,
          stock: Number(stock),
          isNew,
          hamperEligible,
          hamperCategory,
          giftFor,
        }),
      });

      if (!res.ok) throw new Error('Failed to update product');
      router.push('/admin/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ paddingTop: '5rem', textAlign: 'center' }}>Loading product details...</div>;
  }

  return (
    <main className="container fade-in" style={{ maxWidth: '840px', paddingTop: '3rem' }}>
      <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '3rem' }}>
        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--line)', paddingBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Atelier Product Form
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, margin: '0.3rem 0 0 0' }}>
            EDIT CREATION #{id}
          </h1>
        </div>

        {error && (
          <div style={{ padding: '0.75rem 1rem', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Creation Title
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Brand Taxonomy
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
              >
                {BRAND_OPTIONS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {brand === 'Custom Brand...' && (
                <input
                  type="text"
                  placeholder="Enter brand name"
                  value={customBrand}
                  onChange={(e) => setCustomBrand(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', marginTop: '0.5rem', outline: 'none' }}
                />
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Category Taxonomy
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
              >
                <option value="Fragrances">Fragrances</option>
                <option value="Luxury Candles">Luxury Candles</option>
                <option value="Apparel">Apparel</option>
                <option value="Hampers">Hampers (Chocolates/Gifts)</option>
                <option value="Home &amp; Object">Home &amp; Object</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Price (INR ₹)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Inventory Stock
            </label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Audience (Men / Women / Unisex)
            </label>
            <select
              value={giftFor}
              onChange={(e) => setGiftFor(e.target.value)}
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
            >
              <option value="Both">Unisex (Men &amp; Women)</option>
              <option value="Her">Women / Gifts for Her</option>
              <option value="Him">Men / Gifts for Him</option>
            </select>
          </div>

          {/* Hamper Eligibility & Sub-category */}
          <div style={{ border: '1px solid var(--line)', backgroundColor: '#F7F4EF', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input
                type="checkbox"
                id="hamperEligibleEdit"
                checked={hamperEligible}
                onChange={(e) => setHamperEligible(e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="hamperEligibleEdit" style={{ fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                🎁 Eligible for Custom Gift Hamper Builder (&quot;The Gifting Edit&quot;)
              </label>
            </div>

            {hamperEligible && (
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Hamper Sub-Category Tag
                </label>
                <select
                  value={hamperCategory}
                  onChange={(e) => setHamperCategory(e.target.value)}
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
                >
                  <option value="Perfume">Perfume / Extrait</option>
                  <option value="Chocolate">Artisanal Chocolate</option>
                  <option value="Candle">Candle / Incense</option>
                  <option value="Home/Decor">Home Decor &amp; Object</option>
                  <option value="Other">Other Gift Accessory</option>
                </select>
              </div>
            )}
          </div>

          {/* Image Uploader */}
          <ImageUploader imageUrl={imageUrl} onImageChange={setImageUrl} />

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Description &amp; Notes
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <input
              type="checkbox"
              id="isNewEdit"
              checked={isNew}
              onChange={(e) => setIsNew(e.target.checked)}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <label htmlFor="isNewEdit" style={{ fontSize: '0.85rem', cursor: 'pointer' }}>
              Tag as &quot;ATELIER EXCLUSIVE&quot; badge
            </label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                flex: 1,
                padding: '1rem',
                backgroundColor: '#171412',
                color: '#F7F4EF',
                border: 'none',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting ? 'Updating...' : 'Update Product'}
            </button>
            <button
              type="button"
              onClick={() => router.push('/admin/dashboard')}
              style={{
                padding: '1rem 1.5rem',
                backgroundColor: 'transparent',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
