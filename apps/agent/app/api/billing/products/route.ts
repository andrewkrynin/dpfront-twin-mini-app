import Stripe from 'stripe';

import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json(
        { error: 'Missing required query param: productId' },
        { status: 400 }
      );
    }

    // Get product
    const product = await stripe.products.retrieve(productId);

    // Get prices for the product (active only)
    const prices = await stripe.prices.list({
      product: productId,
      active: true,
      expand: ['data.transform_quantity', 'data.tiers'],
      limit: 100,
    });

    return NextResponse.json({ product, prices: prices.data });
  } catch (error) {
    console.error('Error fetching Stripe product/prices:', error);
    return NextResponse.json({ error: 'Failed to fetch product data' }, { status: 500 });
  }
}
