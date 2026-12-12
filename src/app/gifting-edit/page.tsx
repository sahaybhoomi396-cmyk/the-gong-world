'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Product, HamperBoxTier } from '@/lib/db';
import { useCart } from '@/context/CartContext';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop';

export default function GiftingEditPage() {
  const router = useRouter();
  const { addHamperToCart, trunkItems, selectedTrunkSlug, toggleTrunkItem, clearTrunkDraft } = useCart();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [boxes, setBoxes] = useState<HamperBoxTier[]>([]);
  const [eligibleProducts, setEligibleProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const draftHydratedRef = useRef(false);

  // Selected State
  const [selectedBox, setSelectedBox] = useState<HamperBoxTier | null>(null);
  const [selectedItems, setSelectedItems] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [recipientName, setRecipientName] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [includeAbcdCard, setIncludeAbcdCard] = useState(false);
  const [abcdCardValue, setAbcdCardValue] = useState<number>(5000);

  useEffect(() => {
    async function loadData() {
      try {
        const [boxRes, prodRes] = await Promise.all([
          fetch('/api/hampers/boxes', { cache: 'no-store' }),
          fetch('/api/products', { cache: 'no-store' }),
        ]);

        const boxData: HamperBoxTier[] = await boxRes.json();
        const prodData: Product[] = await prodRes.json();

        setBoxes(boxData);
        setEligibleProducts(
          prodData.filter(
            (p) =>
              p.hamperEligible ||
              p.category === 'Hampers' ||
              p.category === 'Fragrances' ||
              p.category === 'Swarovski Jewellery' ||
              p.category === "Victoria's Secret Lingerie" ||
              p.category === 'Home & Object'
          )
        );
      } catch {
        // error handling
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (draftHydratedRef.current || boxes.length === 0) return;
    if (trunkItems.length > 0) {
      draftHydratedRef.current = true;
      const matchedTier =
        boxes.find((b) => b.slug === selectedTrunkSlug) ||
        boxes.find((b) => b.maxItems >= trunkItems.length) ||
        boxes[boxes.length - 1];
      setSelectedBox(matchedTier);
      setSelectedItems(trunkItems.slice(0, matchedTier.maxItems));
      setStep(2);
    }
  }, [boxes, trunkItems, selectedTrunkSlug]);

  // Filtered products for Step 2
  const filteredProducts = eligibleProducts.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Perfume')
      return p.hamperCategory === 'Perfume' || p.category === 'Fragrances' || p.category.toLowerCase().includes('perfume');
    if (activeCategory === 'Jewellery')
      return p.hamperCategory === 'Jewellery' || p.category.toLowerCase().includes('swarovski') || p.brand.toLowerCase().includes('swarovski');
    if (activeCategory === 'Lingerie')
      return p.hamperCategory === 'Lingerie' || p.category.toLowerCase().includes('lingerie') || p.brand.toLowerCase().includes('victoria');
    if (activeCategory === 'Chocolate') return p.hamperCategory === 'Chocolate' || p.category === 'Hampers';
    if (activeCategory === 'Home/Decor') return p.hamperCategory === 'Home/Decor';
    return true;
  });

  const handleToggleItem = (product: Product) => {
    if (!selectedBox) return;

    const exists = selectedItems.some((item) => item.id === product.id);
    if (exists) {
      setSelectedItems((prev) => prev.filter((item) => item.id !== product.id));
      toggleTrunkItem(product);
    } else {
      if (selectedItems.length >= selectedBox.maxItems) {
        alert(`Your ${selectedBox.name} holds a maximum of ${selectedBox.maxItems} items. Please remove an item first or upgrade your box size.`);
        return;
      }
      setSelectedItems((prev) => [...prev, product]);
      toggleTrunkItem(product);
    }
  };

  const calculateTotal = () => {
    if (!selectedBox) return 0;
    const itemsSum = selectedItems.reduce((sum, item) => sum + item.price, 0);
    const cardSum = includeAbcdCard ? abcdCardValue : 0;
    return selectedBox.basePrice + itemsSum + cardSum;
  };

  const handleAddToCart = () => {
    if (!selectedBox) return;

    const finalItems: Product[] = [...selectedItems];
    if (includeAbcdCard) {
      finalItems.push({
        id: 900000 + abcdCardValue,
        slug: 'aetherlynx-aditya-birla-capital-card',
        name: `Aetherlynx × Aditya Birla Capital Card (₹${abcdCardValue.toLocaleString('en-IN')})`,
        description: 'Official Aetherlynx × Aditya Birla Capital Exclusive Partnership Card',
        category: 'Gift Card',
        brand: 'Aetherlynx × Aditya Birla Capital',
        price: abcdCardValue,
        imageUrl: FALLBACK_IMAGE,
        images: [FALLBACK_IMAGE],
        stock: 99,
        isNew: true,
      });
    }

    addHamperToCart({
      id: `hamper_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      boxTier: selectedBox,
      selectedItems: finalItems,
      recipientName,
      giftNote,
      totalPrice: calculateTotal(),
    });

    clearTrunkDraft();
    router.push('/checkout');
  };

  if (loading) {
    return <div className="container" style={{ paddingTop: '5rem', textAlign: 'center' }}>Loading The Gifting Edit...</div>;
  }

  return (
    <main className="container fade-in" style={{ paddingTop: '3rem' }}>
      {/* Header Banner */}
      <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '3rem', marginBottom: '3.5rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto 3.5rem auto' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
          Weddings &amp; Occasion Gifting
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3.4rem', fontWeight: 400, margin: '0.5rem 0 1rem 0', letterSpacing: '0.06em' }}>
          THE GIFTING EDIT
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
          Curate a bespoke wedding trunk or celebratory gift box. Select an artisanal keepsake trunk, fill it with extraits, crystal jewellery, silk pieces &amp; artisanal chocolates, and personalize a wax-sealed card.
        </p>

        {/* Aetherlynx x Aditya Birla Capital Partnership Banner */}
        <div
          style={{
            marginTop: '2rem',
            padding: '1.25rem 1.75rem',
            border: '1px solid var(--ink)',
            backgroundColor: '#FFFFFF',
            textAlign: 'center',
          }}
        >
          <span style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
            Aetherlynx × Aditya Birla Capital — Exclusive Partnership
          </span>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', margin: '0.4rem 0 0 0', color: 'var(--ink)' }}>
            Now include official Aetherlynx × Aditya Birla Capital Cards inside your custom-curated trunk in Step 3.
          </p>
        </div>
      </div>

      {/* Step Stepper Navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2.5rem',
          marginBottom: '4rem',
          borderBottom: '1px solid var(--line)',
          paddingBottom: '1.5rem',
          fontSize: '0.75rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}
      >
        <div
          onClick={() => setStep(1)}
          style={{
            cursor: 'pointer',
            color: step === 1 ? 'var(--ink)' : 'var(--muted)',
            fontWeight: step === 1 ? 600 : 400,
            borderBottom: step === 1 ? '2px solid var(--ink)' : '2px solid transparent',
            paddingBottom: '1.5rem',
            marginBottom: '-1.5rem',
          }}
        >
          1. Choose Trunk ({selectedBox ? selectedBox.name : 'Select'})
        </div>
        <div
          onClick={() => selectedBox && setStep(2)}
          style={{
            cursor: selectedBox ? 'pointer' : 'not-allowed',
            opacity: selectedBox ? 1 : 0.4,
            color: step === 2 ? 'var(--ink)' : 'var(--muted)',
            fontWeight: step === 2 ? 600 : 400,
            borderBottom: step === 2 ? '2px solid var(--ink)' : '2px solid transparent',
            paddingBottom: '1.5rem',
            marginBottom: '-1.5rem',
          }}
        >
          2. Fill Trunk ({selectedItems.length}/{selectedBox ? selectedBox.maxItems : 0})
        </div>
        <div
          onClick={() => selectedBox && setStep(3)}
          style={{
            cursor: selectedBox ? 'pointer' : 'not-allowed',
            opacity: selectedBox ? 1 : 0.4,
            color: step === 3 ? 'var(--ink)' : 'var(--muted)',
            fontWeight: step === 3 ? 600 : 400,
            borderBottom: step === 3 ? '2px solid var(--ink)' : '2px solid transparent',
            paddingBottom: '1.5rem',
            marginBottom: '-1.5rem',
          }}
        >
          3. Card &amp; Message
        </div>
        <div
          onClick={() => selectedBox && setStep(4)}
          style={{
            cursor: selectedBox ? 'pointer' : 'not-allowed',
            opacity: selectedBox ? 1 : 0.4,
            color: step === 4 ? 'var(--ink)' : 'var(--muted)',
            fontWeight: step === 4 ? 600 : 400,
            borderBottom: step === 4 ? '2px solid var(--ink)' : '2px solid transparent',
            paddingBottom: '1.5rem',
            marginBottom: '-1.5rem',
          }}
        >
          4. Review &amp; Acquire
        </div>
      </div>

      {/* STEP 1: CHOOSE BOX TIER */}
      {step === 1 && (
        <div className="fade-in">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400 }}>
              Step 1: Select Your Keepsake Trunk
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
              Base price includes rigid trunk, velvet tray, silk ribbon wrapping &amp; wax-sealed card.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
            }}
          >
            {boxes.map((box) => {
              const isSelected = selectedBox?.id === box.id;
              return (
                <div
                  key={box.id}
                  onClick={() => {
                    setSelectedBox(box);
                    // Trim selected items if exceeding new maxItems
                    if (selectedItems.length > box.maxItems) {
                      setSelectedItems((prev) => prev.slice(0, box.maxItems));
                    }
                  }}
                  style={{
                    border: isSelected ? '2px solid var(--ink)' : '1px solid var(--line)',
                    backgroundColor: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'border-color 0.3s ease',
                  }}
                >
                  <div>
                    <div style={{ position: 'relative', width: '100%', height: '280px', backgroundColor: '#F9F8F6' }}>
                      <Image
                        src={box.imageUrl || FALLBACK_IMAGE}
                        alt={box.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        unoptimized
                      />
                      {isSelected && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '16px',
                            right: '16px',
                            backgroundColor: '#B5432E',
                            color: '#FFFFFF',
                            fontSize: '0.65rem',
                            letterSpacing: '0.15em',
                            padding: '6px 12px',
                            fontWeight: 600,
                          }}
                        >
                          SELECTED
                        </span>
                      )}
                    </div>

                    <div style={{ padding: '2rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, margin: 0 }}>
                          {box.name}
                        </h3>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--muted)' }}>
                          ₹{box.basePrice.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600, marginBottom: '1rem' }}>
                        Capacity: Up to {box.maxItems} items
                      </div>

                      <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: '1.6' }}>
                        {box.description}
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: '0 2rem 2rem 2rem' }}>
                    <button
                      onClick={() => {
                        setSelectedBox(box);
                        setStep(2);
                      }}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        backgroundColor: isSelected ? '#171412' : '#F7F4EF',
                        color: isSelected ? '#F7F4EF' : 'var(--ink)',
                        border: '1px solid var(--line)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      {isSelected ? 'Continue to Fill Trunk →' : 'Select Trunk'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: FILL TRUNK */}
      {step === 2 && selectedBox && (
        <div className="fade-in">
          {/* Progress Bar & Counter */}
          <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '1.5rem 2rem', marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Step 2: Fill Trunk ({selectedBox.name})
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400, margin: '0.2rem 0 0 0' }}>
                {selectedItems.length} of {selectedBox.maxItems} Items Selected
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}>
                Running Total: ₹{calculateTotal().toLocaleString('en-IN')}
              </div>
              <button
                onClick={() => setStep(3)}
                style={{
                  padding: '0.85rem 1.75rem',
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
                Next: Add Gift Card →
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '1.75rem', flexWrap: 'wrap', marginBottom: '3rem', borderBottom: '1px solid var(--line)', paddingBottom: '1rem', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
            {['All', 'Perfume', 'Jewellery', 'Lingerie', 'Chocolate', 'Home/Decor'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: activeCategory === cat ? 'var(--ink)' : 'var(--muted)',
                  fontWeight: activeCategory === cat ? 600 : 400,
                  borderBottom: activeCategory === cat ? '2px solid var(--ink)' : '2px solid transparent',
                  paddingBottom: '1rem',
                  marginBottom: '-1rem',
                  cursor: 'pointer',
                }}
              >
                {cat === 'All'
                  ? 'All Components'
                  : cat === 'Perfume'
                    ? 'Perfumes & Extraits'
                    : cat === 'Jewellery'
                      ? 'Swarovski Jewellery'
                      : cat === 'Lingerie'
                        ? "Victoria's Secret Lingerie"
                        : cat === 'Chocolate'
                          ? 'Artisanal Chocolates'
                          : 'Decor & Objects'}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2.5rem' }}>
            {filteredProducts.map((product) => {
              const isAdded = selectedItems.some((item) => item.id === product.id);
              return (
                <div key={product.id} style={{ border: '1px solid var(--line)', backgroundColor: 'var(--surface)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', backgroundColor: 'var(--photo-frame)' }}>
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        style={{
                          objectFit: product.imageUrl.includes('asset.swarovski.com') ? 'contain' : 'cover',
                          padding: product.imageUrl.includes('asset.swarovski.com') ? '0.75rem' : undefined,
                        }}
                        referrerPolicy="no-referrer"
                        unoptimized
                      />
                      {isAdded && (
                        <span style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: '#B5432E', color: '#FFFFFF', fontSize: '0.6rem', padding: '4px 8px', fontWeight: 600, letterSpacing: '0.1em' }}>
                          ADDED TO TRUNK
                        </span>
                      )}
                    </div>

                    <div style={{ padding: '1.25rem' }}>
                      <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--muted)' }}>
                        {product.brand} — {product.hamperCategory || product.category}
                        {product.volume ? ` · ${product.volume}` : ''}
                      </span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 400, margin: '0.3rem 0' }}>
                        {product.name}
                      </h3>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--muted)' }}>
                        +₹{product.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '0 1.25rem 1.25rem 1.25rem' }}>
                    <button
                      onClick={() => handleToggleItem(product)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: isAdded ? '#B5432E' : '#171412',
                        color: '#FFFFFF',
                        border: 'none',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      {isAdded ? '✓ Remove from Trunk' : '+ Add to Trunk'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: PERSONALIZATION */}
      {step === 3 && selectedBox && (
        <div className="fade-in" style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '3.5rem 3rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem', borderBottom: '1px solid var(--line)', paddingBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
                Personalization
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, margin: '0.4rem 0 0 0' }}>
                WAX-SEALED GIFT CARD
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Recipient Name (Printed on Calligraphy Card)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Lord &amp; Lady Sahay / Ananya &amp; Kabir"
                  style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Personal Gift Note / Wedding Congratulations
                </label>
                <textarea
                  rows={5}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write your heartfelt wishes here. Our atelier calligrapher will hand-transcribe your message onto foil-embossed parchment."
                  style={{ width: '100%', padding: '0.85rem', border: '1px solid var(--line)', backgroundColor: '#F7F4EF', outline: 'none', fontFamily: 'inherit' }}
                />
              </div>

              {/* Aetherlynx x Aditya Birla Capital Exclusive Card Partnership */}
              <div style={{ border: '1px solid var(--ink)', backgroundColor: '#F7F4EF', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
                  Exclusive Partnership
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0.35rem 0 0.5rem 0' }}>
                  Aetherlynx × Aditya Birla Capital Cards
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                  Elevate your custom trunk with an official Aetherlynx × Aditya Birla Capital Card — seamlessly presented inside your wax-sealed envelope.
                </p>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={includeAbcdCard}
                    onChange={(e) => setIncludeAbcdCard(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  Include an Aetherlynx × Aditya Birla Capital Card in this trunk
                </label>

                {includeAbcdCard && (
                  <div style={{ marginTop: '1.25rem' }}>
                    <span style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.65rem' }}>
                      Select Gift Card Value
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.65rem' }}>
                      {[2500, 5000, 10000, 25000].map((val) => {
                        const active = abcdCardValue === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setAbcdCardValue(val)}
                            style={{
                              padding: '0.7rem 0.5rem',
                              backgroundColor: active ? '#171412' : '#FFFFFF',
                              color: active ? '#F7F4EF' : 'var(--ink)',
                              border: '1px solid var(--line)',
                              fontSize: '0.8rem',
                              fontWeight: active ? 600 : 400,
                              cursor: 'pointer',
                            }}
                          >
                            ₹{val.toLocaleString('en-IN')}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button
                  onClick={() => setStep(2)}
                  style={{ padding: '1rem 1.5rem', backgroundColor: 'transparent', border: '1px solid var(--line)', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}
                >
                  ← Back to Trunk Items
                </button>
                <button
                  onClick={() => setStep(4)}
                  style={{ flex: 1, padding: '1rem', backgroundColor: '#171412', color: '#F7F4EF', border: 'none', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}
                >
                  Preview Custom Trunk →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: PREVIEW & ACQUIRE */}
      {step === 4 && selectedBox && (
        <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ border: '1px solid var(--line)', backgroundColor: '#FFFFFF', padding: '3.5rem' }}>
            <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '1.5rem', marginBottom: '2.5rem', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
                Step 4: Atelier Summary
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 400, margin: '0.3rem 0 0 0' }}>
                CUSTOM GIFT TRUNK PREVIEW
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--line)', paddingBottom: '2rem', marginBottom: '2rem' }}>
              <div style={{ position: 'relative', width: '140px', height: '160px', border: '1px solid var(--line)', backgroundColor: '#F9F8F6', flexShrink: 0 }}>
                <Image src={selectedBox.imageUrl || FALLBACK_IMAGE} alt={selectedBox.name} fill style={{ objectFit: 'cover' }} unoptimized />
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400, margin: 0 }}>{selectedBox.name}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Base Box &amp; Presentation: ₹{selectedBox.basePrice.toLocaleString('en-IN')}</div>

                {recipientName && (
                  <div style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
                    <strong>Recipient:</strong> {recipientName}
                  </div>
                )}
                {giftNote && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.5rem', fontStyle: 'italic', backgroundColor: '#F7F4EF', padding: '0.75rem', borderLeft: '2px solid #171412' }}>
                    &quot;{giftNote}&quot;
                  </div>
                )}
              </div>
            </div>

            {/* Selected Components */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
                Trunk Components ({selectedItems.length + (includeAbcdCard ? 1 : 0)} items)
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {selectedItems.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ position: 'relative', width: '40px', height: '50px', border: '1px solid var(--line)' }}>
                        <Image src={item.imageUrl} alt={item.name} fill style={{ objectFit: 'cover' }} unoptimized />
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>{item.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{item.brand}</div>
                      </div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>₹{item.price.toLocaleString('en-IN')}</div>
                  </div>
                ))}

                {includeAbcdCard && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '0.75rem', backgroundColor: '#F7F4EF', padding: '0.85rem' }}>
                    <div>
                      <div style={{ fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B5432E', fontWeight: 600 }}>
                        Exclusive Partnership
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginTop: '0.2rem' }}>
                        Aetherlynx × Aditya Birla Capital Card
                      </div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>₹{abcdCardValue.toLocaleString('en-IN')}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Total Calculation */}
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '1.5rem', marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>Total Bespoke Trunk Value</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 500 }}>
                ₹{calculateTotal().toLocaleString('en-IN')}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              style={{
                width: '100%',
                padding: '1.25rem',
                backgroundColor: '#171412',
                color: '#F7F4EF',
                border: 'none',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Acquire Custom Trunk — ₹{calculateTotal().toLocaleString('en-IN')}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
