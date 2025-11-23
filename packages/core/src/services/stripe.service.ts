import { ApiClient, apiClient } from '../api';
import { ApiResult } from '../lib/api/types';

export interface StripeSubscription {
  stripeSubscriptionId: string;
  stripeCustomerId: string;
  productId: string;
  priceId: string;
  stripePriceId: string;
  stripeProductId: string;
  status:
    | 'active'
    | 'canceled'
    | 'incomplete'
    | 'incomplete_expired'
    | 'past_due'
    | 'trialing'
    | 'unpaid';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  planInterval: 'day' | 'week' | 'month' | 'year';
  planAmount: number;
}

export interface StripeSubscriptionResponse {
  subscription: StripeSubscription;
}

export class StripeService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async createCheckoutSession(
    priceId: string,
    userId: string | number,
    options?: {
      mode?: 'payment' | 'subscription';
      customerId?: string;
      successUrl?: string;
      cancelUrl?: string;
    }
  ): ApiResult<any> {
    return this.apiClient.post<any>(
      `/v2/payments/stripe/create-checkout-session`,
      {
        priceId,
        userId,
        ...options,
      },
      { returnFullResponse: true }
    );
  }

  async verifySession(sessionId: string): ApiResult<any> {
    return this.apiClient.get<any>(`/v2/payments/stripe/verify-session?session_id=${sessionId}`);
  }

  async getSubscription(): ApiResult<StripeSubscriptionResponse> {
    return this.apiClient.get<StripeSubscriptionResponse>(`/v2/payments/stripe/subscription`);
  }

  async cancelSubscription(): ApiResult<any> {
    return this.apiClient.post<any>(`/v2/payments/stripe/subscription/cancel`);
  }
}

export const stripeService = new StripeService(apiClient);
