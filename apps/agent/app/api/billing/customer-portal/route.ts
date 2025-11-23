import Stripe from 'stripe';

import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerId, returnUrl } = body;

    if (!customerId) {
      return NextResponse.json(
        { error: 'Missing required field: customerId' },
        { status: 400 }
      );
    }

    // Create a customer portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl || `${process.env.NEXT_PUBLIC_API_BASE_URL_WEB || 'http://localhost:3000'}/billing`,
    });

    return NextResponse.json({ 
      success: true,
      data: {
        url: portalSession.url
      }
    });

  } catch (error) {
    console.error('Error creating customer portal session:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Failed to create customer portal session',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}