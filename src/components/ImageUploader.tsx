'use client';

import React, { useState } from 'react';
import Image from 'next/image';

type ImageUploaderProps = {
  imageUrl: string;
  onImageChange: (url: string) => void;
};

const PRESET_IMAGES = [
  { label: 'Amber Extrait Bottle', url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop' },
  { label: 'Solstice Botanical Glass', url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop' },
  { label: 'Obsidian Perfume Flacon', url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop' },
  { label: 'Silk Kimono Coat Flatlay', url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop' },
  { label: 'Sculpted Linen Trousers', url: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1000&auto=format&fit=crop' },
  { label: 'Bronze Gong Candle', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1000&auto=format&fit=crop' },
];

export default function ImageUploader({ imageUrl, onImageChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      onImageChange(data.url);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Image upload failed');
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <label style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)' }}>
        Product Image &amp; Media
      </label>

      {/* Preview Box */}
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {imageUrl ? (
          <div style={{ position: 'relative', width: '120px', height: '150px', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', flexShrink: 0 }}>
            <Image
              src={imageUrl}
              alt="Preview"
              fill
              style={{ objectFit: 'cover' }}
              unoptimized
            />
          </div>
        ) : (
          <div style={{ width: '120px', height: '150px', border: '1px border-dashed var(--line)', backgroundColor: '#F7F4EF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', padding: '0.5rem' }}>
            No Image Selected
          </div>
        )}

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* File input from computer */}
          <div
            style={{
              border: '2px dashed var(--line)',
              backgroundColor: '#FFFFFF',
              padding: '1.25rem',
              textAlign: 'center',
              cursor: 'pointer',
            }}
          >
            <input
              type="file"
              accept="image/*"
              id="device-file-upload"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            <label htmlFor="device-file-upload" style={{ cursor: 'pointer', display: 'block' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.25rem' }}>
                {uploading ? 'Uploading image from device...' : '📷 Choose photo from your computer'}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                Supports PNG, JPG, WEBP (saved to local uploads / Cloudinary)
              </div>
            </label>
          </div>

          {/* Direct URL input */}
          <div>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '0.35rem' }}>
              Or enter external image URL directly:
            </div>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => onImageChange(e.target.value)}
              placeholder="https://..."
              style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none', fontSize: '0.85rem' }}
            />
          </div>

          {error && <div style={{ fontSize: '0.75rem', color: '#991B1B' }}>{error}</div>}
        </div>
      </div>

      {/* Flat-lay Presets */}
      <div>
        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: '0.5rem' }}>
          Or select high-fashion flat-lay preset:
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '0.75rem' }}>
          {PRESET_IMAGES.map((preset, idx) => (
            <div
              key={idx}
              onClick={() => onImageChange(preset.url)}
              style={{
                position: 'relative',
                height: '75px',
                border: imageUrl === preset.url ? '2px solid var(--ink)' : '1px solid var(--line)',
                cursor: 'pointer',
                overflow: 'hidden',
              }}
            >
              <Image src={preset.url} alt={preset.label} fill style={{ objectFit: 'cover' }} unoptimized />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
