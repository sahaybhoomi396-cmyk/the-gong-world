'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product } from '@/lib/db';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop';

function TableThumbnail({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  useEffect(() => {
    setImgSrc(src || FALLBACK_IMAGE);
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      style={{ objectFit: 'cover' }}
      onError={() => setImgSrc(FALLBACK_IMAGE)}
      unoptimized
    />
  );
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products', { cache: 'no-store' });
      const data = await res.json();
      setProducts(data);
    } catch {
      // error handling
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this creation from the catalog?')) return;
    setDeletingId(id);

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch {
      alert('Failed to delete product');
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <main className="container fade-in" style={{ paddingTop: '3rem' }}>
      {/* Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '1.5rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Atelier Management
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 400,
              margin: '0.2rem 0 0 0',
              letterSpacing: '0.08em',
            }}
          >
            PRODUCT CATALOG &amp; INVENTORY
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link
            href="/admin/hampers"
            style={{
              padding: '0.85rem 1.25rem',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--line)',
              color: '#B5432E',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            🎁 Hamper Box Tiers
          </Link>
          <Link
            href="/admin/products/new"
            style={{
              padding: '0.85rem 1.5rem',
              backgroundColor: '#171412',
              color: '#F7F4EF',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            + Add New Creation
          </Link>
          <button
            onClick={handleLogout}
            style={{
              padding: '0.85rem 1.25rem',
              backgroundColor: 'transparent',
              border: '1px solid var(--line)',
              color: 'var(--ink)',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Metrics overview */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '1.5rem' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Total Creations
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 500, marginTop: '0.5rem' }}>
            {products.length}
          </div>
        </div>

        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '1.5rem' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Total Inventory Stock
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 500, marginTop: '0.5rem' }}>
            {products.reduce((acc, p) => acc + (p.stock || 0), 0)}
          </div>
        </div>

        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '1.5rem' }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Active Categories
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 500, marginTop: '0.5rem' }}>
            {new Set(products.map((p) => p.category)).size}
          </div>
        </div>
      </div>

      {/* Product Table */}
      <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--line)', backgroundColor: '#F7F4EF' }}>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Image</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Name &amp; Slug</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Category</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Price</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Stock</th>
              <th style={{ padding: '1rem 1.5rem', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)' }}>
                  Loading catalog...
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)' }}>
                  No products in catalog. Click &quot;Add New Creation&quot; to populate your store.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ position: 'relative', width: '54px', height: '70px', border: '1px solid var(--line)' }}>
                      <TableThumbnail src={product.imageUrl} alt={product.name} />
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 500 }}>
                      {product.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontFamily: 'monospace', marginTop: '0.2rem' }}>
                      /{product.slug}
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace' }}>
                    {product.stock}
                  </td>
                  <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        style={{
                          padding: '0.4rem 0.8rem',
                          border: '1px solid var(--line)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          textDecoration: 'none',
                          color: 'var(--ink)',
                        }}
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={deletingId === product.id}
                        style={{
                          padding: '0.4rem 0.8rem',
                          backgroundColor: 'transparent',
                          border: '1px solid #FCA5A5',
                          color: '#991B1B',
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          cursor: 'pointer',
                        }}
                      >
                        {deletingId === product.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
