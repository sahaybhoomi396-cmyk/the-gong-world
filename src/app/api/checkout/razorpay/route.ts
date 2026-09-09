import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { amount, currency = 'INR', items, customer } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    // Generate mock/sandbox Razorpay order payload
    const mockOrderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    return NextResponse.json({
      success: true,
      id: mockOrderId,
      amount: amount * 100, // amount in paise
      currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder_key',
      customer,
      itemsCount: items?.length || 0,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to initiate order' }, { status: 500 });
  }
}
