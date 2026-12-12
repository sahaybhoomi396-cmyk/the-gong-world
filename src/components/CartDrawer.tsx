'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cart, hampers, isOpen, closeCart, removeFromCart, updateQuantity, removeHamperFromCart, totalAmount, totalItems } = useCart();
  const [expandedHamperId, setExpandedHamperId] = useState<string | null>(null);

  if (!isOpen) return null;

  const isEmpty = cart.length === 0 && hampers.length === 0;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(23, 20, 18, 0.4)',
        backdropFilter: 'blur(4px)',
        transition: 'opacity 0.3s ease',
      }}
    >
      {/* Backdrop click to close */}
      <div style={{ position: 'absolute', inset: 0 }} onClick={closeCart} />

      {/* Drawer */}
      <div
        style={{
          position: 'relative',
          zIndex: 101,
          width: '100%',
          maxWidth: '480px',
          height: '100%',
          backgroundColor: 'var(--bg)',
          borderLeft: '1px solid var(--line)',
          display: 'flex',
          flexDirection: 'column',
          padding: '2rem',
          boxSizing: 'border-box',
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--line)',
            paddingBottom: '1.25rem',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 500,
                margin: 0,
                color: 'var(--ink)',
              }}
            >
              YOUR BAG
            </h2>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--muted)' }}>
              {totalItems} {totalItems === 1 ? 'ITEM' : 'ITEMS'}
            </span>
          </div>

          <button
            onClick={closeCart}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.5rem',
              color: 'var(--ink)',
              padding: '0.5rem',
            }}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 0' }}>
          {isEmpty ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--muted)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Your bag is empty.</p>
              <p style={{ fontSize: '0.85rem' }}>Discover our extraits, apparel &amp; custom gift trunks.</p>
            </div>
          ) : (
            <>
              {/* Custom Gift Hampers */}
              {hampers.map((hamper) => {
                const isExpanded = expandedHamperId === hamper.id;
                return (
                  <div
                    key={hamper.id}
                    style={{
                      borderBottom: '1px solid var(--line)',
                      paddingBottom: '1.25rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <div
                        style={{
                          position: 'relative',
                          width: '80px',
                          height: '100px',
                          backgroundColor: 'var(--photo-frame)',
                          border: '1px solid var(--line)',
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={hamper.boxTier.imageUrl}
                          alt={hamper.boxTier.name}
                          fill
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>

                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#B5432E', fontWeight: 600 }}>
                            Custom Gift Trunk
                          </span>
                          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 400, margin: '0.2rem 0', color: 'var(--ink)' }}>
                            {hamper.boxTier.name}
                          </h3>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                            ₹{hamper.totalPrice.toLocaleString('en-IN')}
                          </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                          <button
                            onClick={() => setExpandedHamperId(isExpanded ? null : hamper.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              fontSize: '0.7rem',
                              letterSpacing: '0.1em',
                              color: 'var(--ink)',
                              textDecoration: 'underline',
                              cursor: 'pointer',
                              padding: 0,
                            }}
                          >
                            {isExpanded ? 'Hide contents ↑' : `See what's inside (${hamper.selectedItems.length} items) ↓`}
                          </button>

                          <button
                            onClick={() => removeHamperFromCart(hamper.id)}
                            style={{
                              border: 'none',
                              background: 'none',
                              fontSize: '0.7rem',
                              letterSpacing: '0.1em',
                              color: '#B5432E',
                              cursor: 'pointer',
                              textTransform: 'uppercase',
                              padding: 0,
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Breakdown Accordion */}
                    {isExpanded && (
                      <div style={{ marginTop: '1rem', backgroundColor: 'var(--surface)', border: '1px solid var(--line)', padding: '1rem', fontSize: '0.8rem' }}>
                        <div style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                          Selected Trunk Contents:
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {hamper.selectedItems.map((item) => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px border-dashed var(--line)', paddingBottom: '0.25rem' }}>
                              <span>• {item.name} ({item.brand})</span>
                              <span style={{ color: 'var(--muted)' }}>₹{item.price.toLocaleString('en-IN')}</span>
                            </div>
                          ))}
                        </div>

                        {hamper.recipientName && (
                          <div style={{ marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--line)' }}>
                            <strong>For:</strong> {hamper.recipientName}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Standard Products */}
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    paddingBottom: '1.25rem',
                    marginBottom: '1.25rem',
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '80px',
                      height: '100px',
                      backgroundColor: 'var(--photo-frame)',
                      border: '1px solid var(--line)',
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      style={{
                        objectFit: product.imageUrl.includes('asset.swarovski.com') ? 'contain' : 'cover',
                        padding: product.imageUrl.includes('asset.swarovski.com') ? '0.35rem' : undefined,
                      }}
                      referrerPolicy="no-referrer"
                      unoptimized
                    />
                  </div>

                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)' }}>
                        {product.category}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          fontWeight: 400,
                          margin: '0.2rem 0',
                          color: 'var(--ink)',
                        }}
                      >
                        {product.name}
                      </h3>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                      {/* Quantity Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--line)', backgroundColor: 'var(--surface)' }}>
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          style={{ border: 'none', background: 'none', padding: '0.2rem 0.6rem', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--ink)' }}
                        >
                          -
                        </button>
                        <span style={{ padding: '0 0.5rem', fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--ink)' }}>{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          style={{ border: 'none', background: 'none', padding: '0.2rem 0.6rem', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--ink)' }}
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(product.id)}
                        style={{
                          border: 'none',
                          background: 'none',
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          color: '#B5432E',
                          cursor: 'pointer',
                          textTransform: 'uppercase',
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {!isEmpty && (
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>Subtotal</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 500 }}>
                ₹{totalAmount.toLocaleString('en-IN')}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <a
                href={`https://wa.me/919834051508?text=${encodeURIComponent(
                  `Hi THE GONG WORLD! I would like to order items from my bag (Total: ₹${totalAmount.toLocaleString('en-IN')}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '0.9rem 0',
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderRadius: '3px',
                  boxSizing: 'border-box',
                }}
              >
                <span>💬</span> Quick Order via WhatsApp
              </a>

              <Link
                href="/checkout"
                onClick={closeCart}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '0.9rem 0',
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-ink)',
                  textAlign: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                }}
              >
                Checkout &amp; Fill Delivery Details
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
