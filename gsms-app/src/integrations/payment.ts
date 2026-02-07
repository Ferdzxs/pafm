/**
 * Digital Payment Integration.
 * Mandatory: collect fees (online/branch), link to Digital OR.
 */

export interface CreatePaymentParams {
  entityType: "burial" | "park_reservation" | "facility_reservation" | "utility_ticket";
  entityId: string;
  amount: number;
  description?: string;
  redirectSuccessUrl?: string;
  redirectCancelUrl?: string;
}

export interface CreatePaymentResult {
  success: boolean;
  paymentId?: string;
  gatewayRef?: string;
  checkoutUrl?: string;
  error?: string;
}

/**
 * Create a payment intent / checkout session.
 * Replace with actual payment gateway (e.g. PayMongo, Dragonpay, LGU payment portal).
 */
export async function createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
  // TODO: integrate with payment gateway
  const { entityType, entityId, amount } = params;
  console.info("[Payment] create", { entityType, entityId, amount });
  return {
    success: true,
    paymentId: crypto.randomUUID(),
    gatewayRef: `mock_${Date.now()}`,
    checkoutUrl: undefined,
  };
}

/**
 * Confirm payment completion (webhook or redirect handler).
 */
export async function confirmPayment(paymentId: string, gatewayRef: string): Promise<boolean> {
  // TODO: verify with gateway and update payments table
  return Boolean(paymentId && gatewayRef);
}
