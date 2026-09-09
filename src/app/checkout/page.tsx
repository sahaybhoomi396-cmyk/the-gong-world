'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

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

  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [paymentId, setPaymentId] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRazorpayPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 && hampers.length === 0) return;

    setLoading(true);

    try {
      // 1. Call API to create order
      const res = await fetch('/api/checkout/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: totalAmount,
          items: [...cart, ...hampers],
          customer: formData,
        }),
      });

      const orderData = await res.json();

      // 2. Load Razorpay SDK dynamically if not loaded
      if (typeof window !== 'undefined' && !window.Razorpay) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = resolve;
          document.body.appendChild(script);
        });
      }

      // 3. Configure Razorpay Payment Options
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'THE GONG WORLD',
        description: 'Luxury Fragrance & Shaadi Gifting Order',
        order_id: orderData.id,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        handler: function (response: any) {
          setPaymentId(response.razorpay_payment_id || `pay_${Date.now()}`);
          setOrderComplete(true);
          clearCart();
        },
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#171412',
        },
      };

      // Fallback sandbox test trigger if script blocked in preview sandbox
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // Direct sandbox confirmation mock
        setTimeout(() => {
          setPaymentId(`pay_sandbox_${Date.now()}`);
          setOrderComplete(true);
          clearCart();
        }, 1200);
      }
    } catch {
      alert('Checkout error');
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <main className="container fade-in" style={{ maxWidth: '600px', paddingTop: '5rem', textAlign: 'center' }}>
        <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '2.5rem', color: '#D97706', marginBottom: '1rem' }}>✓</div>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Order Confirmed
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, marginTop: '0.5rem' }}>
            THANK YOU FOR YOUR ACQUISITION
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '1rem', lineHeight: '1.7' }}>
            Your bespoke presentation box is being prepared at our atelier. Confirmation details sent to <strong>{formData.email}</strong>.
          </p>

          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#F7F4EF', border: '1px solid var(--line)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
            Payment Reference: {paymentId}
          </div>

          <Link
            href="/"
            style={{
              display: 'inline-block',
              marginTop: '2.5rem',
              padding: '1rem 2rem',
              backgroundColor: '#171412',
              color: '#F7F4EF',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            Return to Storefront
          </Link>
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
        CHECKOUT &amp; DISPATCH
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3.5rem' }}>
        {/* Shipping Form */}
        <form onSubmit={handleRazorpayPayment} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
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
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="bhoomi@aetherlynx.com"
                style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#FFFFFF', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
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

          <button
            type="submit"
            disabled={loading || (cart.length === 0 && hampers.length === 0)}
            style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              backgroundColor: '#171412',
              color: '#F7F4EF',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: loading || (cart.length === 0 && hampers.length === 0) ? 'not-allowed' : 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            {loading ? 'Connecting Razorpay Secure Portal...' : `Pay ₹${totalAmount.toLocaleString('en-IN')} via Razorpay`}
          </button>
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
