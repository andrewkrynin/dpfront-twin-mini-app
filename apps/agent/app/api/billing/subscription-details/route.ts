import Stripe from 'stripe';

import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { subscriptionId, customerId, priceId, productId } = body;

    if (!subscriptionId) {
      return NextResponse.json(
        { error: 'Missing required field: subscriptionId' },
        { status: 400 }
      );
    }

    // Fetch detailed subscription data from Stripe
    const subscription = await stripe.subscriptions.retrieve(subscriptionId, {
      expand: [
        'items.data.price.product',
        'customer',
        'latest_invoice',
        'latest_invoice.payment_intent'
      ]
    });

    // Fetch customer details
    let customer = null;
    if (customerId) {
      customer = await stripe.customers.retrieve(customerId);
    }

    // Fetch product details with metadata
    let product = null;
    if (productId) {
      product = await stripe.products.retrieve(productId);
    } else if (subscription.items.data[0]?.price?.product) {
      // Get product from first subscription item if productId not provided
      const productFromItem = subscription.items.data[0].price.product;
      if (typeof productFromItem === 'string') {
        product = await stripe.products.retrieve(productFromItem);
      } else {
        product = productFromItem;
      }
    }

    // Fetch price details
    let price = null;
    if (priceId) {
      price = await stripe.prices.retrieve(priceId);
    } else if (subscription.items.data[0]?.price?.id) {
      // Get price from first subscription item if priceId not provided
      price = await stripe.prices.retrieve(subscription.items.data[0].price.id);
    }

    // Get upcoming invoice for next payment information
    let upcomingInvoice = null;
    try {
      if (subscription.status === 'active') {
        upcomingInvoice = await stripe.invoices.list({
          subscription: subscriptionId,
          status: 'draft',
          limit: 1
        });
      }
    } catch (error) {
      // Ignore error if no upcoming invoice
      console.log('No upcoming invoice found');
    }

    // Get payment method if available
    let paymentMethod = null;
    if (subscription.default_payment_method) {
      try {
        paymentMethod = await stripe.paymentMethods.retrieve(
          subscription.default_payment_method as string
        );
      } catch (error) {
        console.log('Could not retrieve payment method');
      }
    }

    const detailedSubscription = {
      // Basic subscription info
      id: subscription.id,
      status: subscription.status,
      currentPeriodStart: (subscription as any).current_period_start ? new Date((subscription as any).current_period_start * 1000) : null,
      currentPeriodEnd: (subscription as any).current_period_end ? new Date((subscription as any).current_period_end * 1000) : null,
      
      // Billing info
      billingCycleAnchor: subscription.billing_cycle_anchor ? new Date(subscription.billing_cycle_anchor * 1000) : null,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      canceledAt: subscription.canceled_at ? new Date(subscription.canceled_at * 1000) : null,
      endedAt: subscription.ended_at ? new Date(subscription.ended_at * 1000) : null,
      
      // Plan details with metadata
      items: subscription.items.data.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: {
          id: item.price.id,
          amount: item.price.unit_amount,
          currency: item.price.currency,
          interval: item.price.recurring?.interval,
          intervalCount: item.price.recurring?.interval_count,
          nickname: item.price.nickname,
          product: item.price.product
        }
      })),
      
      // Metadata from Stripe product and subscription
      planName: (product && 'name' in product) ? product.name || product.metadata?.name : 'Custom Plan',
      planNickname: (product && 'metadata' in product) ? product.metadata?.nickname : price?.nickname,
      planFeatures: (product && 'metadata' in product && product.metadata?.features) ? JSON.parse(product.metadata.features) : [],
      metadata: {
        product: (product && 'metadata' in product) ? product.metadata || {} : {},
        price: price?.metadata || {},
        subscription: subscription.metadata || {}
      },
      
      // Enhanced data from Stripe
      stripeSubscription: subscription,
      stripeCustomer: customer,
      stripeProduct: product,
      stripePrice: price,
      upcomingInvoice,
      paymentMethod
    };

    return NextResponse.json({ 
      success: true,
      data: detailedSubscription 
    });

  } catch (error) {
    console.error('Error fetching detailed subscription data:', error);
    return NextResponse.json({ 
      success: false,
      error: 'Failed to fetch subscription details',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}