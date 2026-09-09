'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const WHATSAPP_NUMBER = '919834051508'; // 9834051508 with India country code 91
const INSTAGRAM_HANDLE = 'thegongworld';

export default function CheckoutPage() {
  const { cart, hampers, totalAmount, totalItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const [orderComplete, setOrderComplete] = useState(false);
  const [lastPlatform, setLastPlatform] = useState<'WhatsApp' | 'Instagram'>('WhatsApp');
  const [copiedOrderText, setCopiedOrderText] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generateOrderMessage = () => {
    let msg = `✨ *NEW ORDER - THE GONG WORLD* ✨\n\n`;
    msg += `🛍️ *ACQUISITION ITEMS (${totalItems} items):*\n`;

    hampers.forEach((hamper, idx) => {
      msg += `${idx + 1}. 🎁 *${hamper.boxTier.name}* (Custom Gift Trunk) - ₹${hamper.totalPrice.toLocaleString('en-IN')}\n`;
      msg += `   Contents: ${hamper.selectedItems.map((i) => i.name).join(', ')}\n`;
      if (hamper.recipientName) msg += `   For: ${hamper.recipientName}\n`;
    });

    cart.forEach(({ product, quantity }, idx) => {
      msg += `${hampers.length + idx + 1}. 💎 *${product.name}* x${quantity} - ₹${(product.price * quantity).toLocaleString('en-IN')}\n`;
    });

    msg += `\n💰 *TOTAL AMOUNT:* ₹${totalAmount.toLocaleString('en-IN')}\n`;
    msg += `🚚 *SHIPPING:* COMPLIMENTARY INSURED EXPRESS\n\n`;

    msg += `👤 *CLIENT DETAILS:*\n`;
    msg += `• *Name:* ${formData.fullName || 'Not provided'}\n`;
    msg += `• *Phone:* ${formData.phone || 'Not provided'}\n`;
    if (formData.email) msg += `• *Email:* ${formData.email}\n`;
    msg += `• *Delivery Address:* ${formData.address ? `${formData.address}, ${formData.city} - ${formData.pincode}` : 'To be shared'}\n\n`;
    msg += `Please confirm availability and send payment options. Thank you!`;

    return msg;
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 && hampers.length === 0) return;

    const message = generateOrderMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    setLastPlatform('WhatsApp');
    setOrderComplete(true);
    clearCart();
    
    window.open(whatsappUrl, '_blank');
  };

  const handleInstagramCheckout = () => {
    if (cart.length === 0 && hampers.length === 0) return;

    const message = generateOrderMessage();
    navigator.clipboard.writeText(message);
    setCopiedOrderText(true);

    const igUrl = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
    setLastPlatform('Instagram');
    setOrderComplete(true);
    clearCart();

    window.open(igUrl, '_blank');
  };

  if (orderComplete) {
    return (
      <main className="container fade-in" style={{ maxWidth: '640px', paddingTop: '5rem', textAlign: 'center' }}>
        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '2.5rem', color: lastPlatform === 'WhatsApp' ? '#25D366' : '#E1306C', marginBottom: '1rem' }}>
            {lastPlatform === 'WhatsApp' ? '💬' : '📸'}
          </div>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Order Sent via {lastPlatform}
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, marginTop: '0.5rem' }}>
            THANK YOU FOR YOUR ACQUISITION
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '1rem', lineHeight: '1.7' }}>
            Your order details have been formatted and directed to our Concierge on <strong>{lastPlatform}</strong> ({lastPlatform === 'WhatsApp' ? '+91 9834051508' : `@${INSTAGRAM_HANDLE}`}). Our team will confirm payment and dispatch shortly.
          </p>

          {copiedOrderText && (
            <div style={{ marginTop: '1.5rem', padding: '0.75rem', backgroundColor: '#F7F4EF', border: '1px solid var(--line)', fontSize: '0.8rem', color: '#171412' }}>
              ✓ Order details copied to your clipboard! Paste into Instagram DM.
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generateOrderMessage())}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.85rem 1.5rem',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '4px',
              }}
            >
              💬 Open WhatsApp (+91 9834051508)
            </a>
            <a
              href={`https://ig.me/m/${INSTAGRAM_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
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
              📸 Open Instagram DM
            </a>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link
              href="/"
              style={{
                fontSize: '0.8rem',
                color: 'var(--muted)',
                textDecoration: 'underline',
              }}
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container fade-in" style={{ paddingTop: '3rem' }}>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.4rem',
          fontWeight: 400,
          marginBottom: '2.5rem',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '1.5rem',
          letterSpacing: '0.08em',
        }}
      >
        CHECKOUT &amp; DIRECT CONCIERGE DISPATCH
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3.5rem' }}>
        {/* Delivery Form & DM Buttons */}
        <form onSubmit={handleWhatsAppCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            1. Client &amp; Delivery Details
          </h2>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Lord / Lady Bhoomi Sahay"
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Phone Number (WhatsApp) *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="9834051508"
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Email Address (Optional)
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="client@gongworld.com"
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
              Street Address &amp; Suite *
            </label>
            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Suite 4B, Gong World Estate"
              style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                City *
              </label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="Mumbai / Delhi"
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                PIN / Postal Code *
              </label>
              <input
                type="text"
                name="pincode"
                required
                value={formData.pincode}
                onChange={handleChange}
                placeholder="400001"
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
              />
            </div>
          </div>

          {/* DM Checkout Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1.5rem' }}>
            <button
              type="submit"
              disabled={cart.length === 0 && hampers.length === 0}
              style={{
                padding: '1.2rem',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                border: 'none',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: cart.length === 0 && hampers.length === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.75rem',
                borderRadius: '4px',
                boxShadow: '0 2px 8px rgba(37, 211, 102, 0.25)',
              }}
            >
              <span>💬</span> Order via WhatsApp (+91 9834051508)
            </button>

            <button
              type="button"
              onClick={handleInstagramCheckout}
              disabled={cart.length === 0 && hampers.length === 0}
              style={{
                padding: '1.1rem',
                backgroundColor: '#171412',
                color: '#F7F4EF',
                border: '1px solid var(--line)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: cart.length === 0 && hampers.length === 0 ? 'not-allowed' : 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span>📸</span> Order via Instagram DM (@{INSTAGRAM_HANDLE})
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '2rem', height: 'fit-content' }}>
          <h2 style={{ fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem' }}>
            2. Acquisition Summary ({totalItems} {totalItems === 1 ? 'Creation' : 'Creations'})
          </h2>

          {cart.length === 0 && hampers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--muted)' }}>
              No items in bag. <Link href="/" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>Browse Storefront</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Hampers */}
              {hampers.map((hamper) => (
                <div key={hamper.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: '60px', height: '75px', border: '1px solid var(--line)', flexShrink: 0 }}>
                    <Image src={hamper.boxTier.imageUrl} alt={hamper.boxTier.name} fill style={{ objectFit: 'cover' }} unoptimized />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>{hamper.boxTier.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#B5432E', marginTop: '0.2rem' }}>
                      Custom Gift Trunk ({hamper.selectedItems.length} items)
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    ₹{hamper.totalPrice.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}

              {/* Standard Products */}
              {cart.map(({ product, quantity }) => (
                <div key={product.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: '60px', height: '75px', border: '1px solid var(--line)', flexShrink: 0 }}>
                    <Image src={product.imageUrl} alt={product.name} fill style={{ objectFit: 'cover' }} unoptimized />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>{product.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.2rem' }}>Qty: {quantity}</div>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    ₹{(product.price * quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '1.25rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                  <span>Insured Express Shipping</span>
                  <span>COMPLIMENTARY</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)' }}>
                  <span>Customs &amp; Duties</span>
                  <span>INCLUDED</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 600, borderTop: '1px solid var(--line)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
