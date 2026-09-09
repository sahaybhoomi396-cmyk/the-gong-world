'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HamperBoxTier } from '@/lib/db';
import ImageUploader from '@/components/ImageUploader';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop';

export default function AdminHampersPage() {
  const router = useRouter();
  const [boxes, setBoxes] = useState<HamperBoxTier[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [maxItems, setMaxItems] = useState('5');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(FALLBACK_IMAGE);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchBoxes = async () => {
    try {
      const res = await fetch('/api/hampers/boxes', { cache: 'no-store' });
      const data = await res.json();
      setBoxes(data);
    } catch {
      // error handling
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoxes();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !basePrice || !maxItems) return;

    setSubmitting(true);

    try {
      if (editingId) {
        // PUT
        await fetch(`/api/hampers/boxes/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            basePrice: Number(basePrice),
            maxItems: Number(maxItems),
            description,
            imageUrl,
          }),
        });
      } else {
        // POST
        await fetch('/api/hampers/boxes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            basePrice: Number(basePrice),
            maxItems: Number(maxItems),
            description,
            imageUrl,
          }),
        });
      }

      // Reset form & reload
      setName('');
      setBasePrice('');
      setMaxItems('5');
      setDescription('');
      setImageUrl(FALLBACK_IMAGE);
      setEditingId(null);
      fetchBoxes();
    } catch {
      alert('Error saving hamper box tier');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (box: HamperBoxTier) => {
    setEditingId(box.id);
    setName(box.name);
    setBasePrice(String(box.basePrice));
    setMaxItems(String(box.maxItems));
    setDescription(box.description);
    setImageUrl(box.imageUrl);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this gift box tier?')) return;
    try {
      await fetch(`/api/hampers/boxes/${id}`, { method: 'DELETE' });
      setBoxes((prev) => prev.filter((b) => b.id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <main className="container fade-in" style={{ paddingTop: '3rem' }}>
      {/* Navigation Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
        <div>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Atelier Management
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, margin: '0.2rem 0 0 0' }}>
            HAMPER BOX TIERS &amp; TRUNKS
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link
            href="/admin/dashboard"
            style={{
              padding: '0.85rem 1.25rem',
              border: '1px solid var(--line)',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              color: 'var(--ink)',
            }}
          >
            ← Back to Product Dashboard
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3.5rem' }}>
        {/* Form Column */}
        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '2.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '1.5rem', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem' }}>
            {editingId ? 'Edit Box Tier' : 'Add New Gift Box Tier'}
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Box Tier Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. The Grand Shaadi Trunk"
                required
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Base Box Price (₹) *
                </label>
                <input
                  type="number"
                  value={basePrice}
                  onChange={(e) => setBasePrice(e.target.value)}
                  placeholder="2500"
                  required
                  style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Max Item Capacity *
                </label>
                <input
                  type="number"
                  value={maxItems}
                  onChange={(e) => setMaxItems(e.target.value)}
                  placeholder="5"
                  required
                  style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
                />
              </div>
            </div>

            <ImageUploader imageUrl={imageUrl} onImageChange={setImageUrl} />

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Description &amp; Packaging Specs
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe box material, silk lining, ribbon & wax-sealed card specs..."
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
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
                  cursor: 'pointer',
                }}
              >
                {submitting ? 'Saving...' : editingId ? 'Update Tier' : 'Create Box Tier'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setName('');
                    setBasePrice('');
                    setMaxItems('5');
                    setDescription('');
                    setImageUrl(FALLBACK_IMAGE);
                  }}
                  style={{ padding: '1rem 1.25rem', border: '1px solid var(--line)', background: 'none', cursor: 'pointer', fontSize: '0.75rem' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List Column */}
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, marginBottom: '1.5rem', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem' }}>
            Active Gift Box Tiers ({boxes.length})
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {loading ? (
              <div style={{ color: 'var(--muted)' }}>Loading box tiers...</div>
            ) : (
              boxes.map((box) => (
                <div key={box.id} style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: '80px', height: '100px', border: '1px solid var(--line)', flexShrink: 0 }}>
                    <Image src={box.imageUrl || FALLBACK_IMAGE} alt={box.name} fill style={{ objectFit: 'cover' }} unoptimized />
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', margin: 0 }}>{box.name}</h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
                      ₹{box.basePrice.toLocaleString('en-IN')} — Max {box.maxItems} items
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.5rem', lineHeight: '1.5' }}>
                      {box.description}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleEdit(box)}
                      style={{ padding: '0.4rem 0.8rem', border: '1px solid var(--line)', background: 'none', fontSize: '0.7rem', textTransform: 'uppercase', cursor: 'pointer' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(box.id)}
                      style={{ padding: '0.4rem 0.8rem', border: '1px solid #FCA5A5', color: '#991B1B', background: 'none', fontSize: '0.7rem', textTransform: 'uppercase', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
