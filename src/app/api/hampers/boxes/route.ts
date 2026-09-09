import { NextResponse } from 'next/server';
import { fetchAllHamperBoxes, createHamperBox } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const boxes = await fetchAllHamperBoxes();
  return NextResponse.json(boxes, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, description, basePrice, maxItems, imageUrl } = body;

    if (!name || !basePrice || !maxItems) {
      return NextResponse.json({ error: 'Name, base price, and max items are required' }, { status: 400 });
    }

    const newBox = await createHamperBox({
      name,
      slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description || '',
      basePrice: Number(basePrice),
      maxItems: Number(maxItems),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop',
    });

    return NextResponse.json(newBox, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create hamper box tier' }, { status: 500 });
  }
}
