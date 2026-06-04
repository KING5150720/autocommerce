import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2026-04-22.dahlia',
  typescript: true,
});

export async function createPaymentIntent(amount: number, currency: string = 'usd', metadata?: Record<string, string>) {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      metadata: metadata || {},
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return {
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    };
  } catch (error: any) {
    console.error('Error creating payment intent:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function createPayout(amount: number, destination: string, currency: string = 'usd') {
  try {
    const payout = await stripe.payouts.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
      destination,
      method: 'instant', // or 'standard'
    });

    return {
      success: true,
      payoutId: payout.id,
      status: payout.status,
      arrivalDate: payout.arrival_date,
    };
  } catch (error: any) {
    console.error('Error creating payout:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function createCustomer(email: string, name?: string) {
  try {
    const customer = await stripe.customers.create({
      email,
      name: name || undefined,
    });

    return {
      success: true,
      customerId: customer.id,
    };
  } catch (error: any) {
    console.error('Error creating customer:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function refundPayment(paymentIntentId: string, amount?: number) {
  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined, // Full refund if no amount
    });

    return {
      success: true,
      refundId: refund.id,
      status: refund.status,
    };
  } catch (error: any) {
    console.error('Error creating refund:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function getPaymentStatus(paymentIntentId: string) {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    return {
      success: true,
      status: paymentIntent.status,
      amount: paymentIntent.amount / 100, // Convert from cents
      currency: paymentIntent.currency,
    };
  } catch (error: any) {
    console.error('Error getting payment status:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}
