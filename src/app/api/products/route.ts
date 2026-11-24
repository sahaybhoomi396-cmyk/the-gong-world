import { NextResponse } from 'next/server';
import { fetchAllProducts, createProduct } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const products = await fetchAllProducts();
  return NextResponse.json(products, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, price, category, description, imageUrl, stock, isNew, brand, giftFor, hamperEligible, hamperCategory } = body;

    if (!name || !price) {
      return NextResponse.json({ error: 'Name and price are required' }, { status: 400 });
    }

    const generatedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProduct = await createProduct({
      name,
      slug: generatedSlug,
      price: Number(price),
      category: category || 'Fragrances',
      description: description || '',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop',
      images: [imageUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop'],
      stock: Number(stock) || 10,
      isNew: Boolean(isNew),
      brand: brand || 'The Gong World',
      giftFor: giftFor || 'Both',
      hamperEligible,
      hamperCategory,
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to create product';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
