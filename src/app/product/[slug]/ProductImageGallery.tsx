'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ProductImageGalleryProps {
  name: string;
  imageUrl: string;
  images?: string[];
  isNew?: boolean;
  stock: number;
}

export default function ProductImageGallery({
  name,
  imageUrl,
  images,
  isNew,
  stock,
}: ProductImageGalleryProps) {
  const gallery = Array.from(
    new Set([...(images && images.length > 0 ? images : []), imageUrl].filter(Boolean))
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSrc = gallery[activeIndex] || imageUrl;
  const isLowStock = stock > 0 && stock <= 5;
  const hasMultiple = gallery.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Main Image Frame */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '4 / 5',
          backgroundColor: '#F3EFE8',
          border: '1px solid var(--line)',
          overflow: 'hidden',
        }}
      >
        <Image
          src={currentSrc}
          alt={`${name} — view ${activeIndex + 1}`}
          fill
          style={{
            objectFit: currentSrc.includes('asset.swarovski.com') ? 'contain' : 'cover',
            padding: currentSrc.includes('asset.swarovski.com') ? '1.25rem' : undefined,
          }}
          referrerPolicy="no-referrer"
          priority
          unoptimized
        />

        {isNew && (
          <span
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              backgroundColor: '#171412',
              color: '#F7F4EF',
              fontSize: '0.62rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              padding: '5px 12px',
              textTransform: 'uppercase',
            }}
          >
            ATELIER EXCLUSIVE
          </span>
        )}

        {isLowStock && (
          <span
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              backgroundColor: 'rgba(23, 20, 18, 0.85)',
              color: '#D97706',
              fontSize: '0.62rem',
              letterSpacing: '0.15em',
              padding: '4px 10px',
              textTransform: 'uppercase',
              backdropFilter: 'blur(4px)',
            }}
          >
            Only {stock} remaining in atelier
          </span>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '36px',
                height: '36px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                fontSize: '1.2rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '36px',
                height: '36px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                fontSize: '1.2rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ›
            </button>
            <span
              style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                padding: '4px 9px',
              }}
            >
              {activeIndex + 1} / {gallery.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(gallery.length, 4)}, 1fr)`, gap: '0.75rem' }}>
          {gallery.map((src, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}`}
                style={{
                  position: 'relative',
                  aspectRatio: '3 / 4',
                  backgroundColor: '#FFFFFF',
                  border: isActive ? '2px solid var(--ink)' : '1px solid var(--line)',
                  padding: 0,
                  cursor: 'pointer',
                  overflow: 'hidden',
                  opacity: isActive ? 1 : 0.7,
                  transition: 'opacity 0.2s ease, border-color 0.2s ease',
                }}
              >
                <Image
                  src={src}
                  alt={`${name} thumbnail ${idx + 1}`}
                  fill
                  style={{ objectFit: 'cover' }}
                  unoptimized
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
