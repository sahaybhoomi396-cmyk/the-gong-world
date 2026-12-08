'use client';

import { useRouter } from 'next/navigation';

interface CollectionBrandSelectProps {
  brands: string[];
  currentSlug: string;
}

export default function CollectionBrandSelect({ brands, currentSlug }: CollectionBrandSelectProps) {
  const router = useRouter();

  const currentBrandMatch =
    brands.find((b) => b.toLowerCase().replace(/[^a-z0-9]+/g, '-') === currentSlug) || '';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (!val) {
      router.push('/collections/fragrances');
      return;
    }
    const slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    router.push(`/collections/${slug}`);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
      <label
        htmlFor="brand-filter-select"
        style={{
          fontSize: '0.7rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
          whiteSpace: 'nowrap',
        }}
      >
        Brand
      </label>
      <select
        id="brand-filter-select"
        value={currentBrandMatch}
        onChange={handleChange}
        style={{
          padding: '0.55rem 1rem',
          border: '1px solid var(--line)',
          backgroundColor: '#FFFFFF',
          color: 'var(--ink)',
          fontSize: '0.75rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          outline: 'none',
          minWidth: '190px',
        }}
      >
        <option value="">All Brands ({brands.length})</option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>
    </div>
  );
}
