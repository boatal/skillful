/**
 * Payment Processor Adapter — STUB
 *
 * STATUS: Placeholder. Requires licensed payment processor integration.
 *
 * For production, integrate:
 * - Stripe (recommended for card payments + payouts)
 * - Dwolla (for ACH bank transfers)
 * - PaySafe / Paysign (for prepaid cards)
 *
 * Legal requirement: Real-money processing requires PCI-DSS compliance
 * and may require money transmitter licenses depending on jurisdiction.
 * Consult legal counsel before going live.
 */

export interface DepositRequest {
  userId: string;
  amountCents: number;
  paymentMethodToken: string; // tokenized by frontend (Stripe Elements, etc.)
  idempotencyKey: string;
}

export interface DepositResult {
  externalTransactionId: string;
  status: "PENDING" | "COMPLETED" | "FAILED";
  amountCents: number;
}

export interface WithdrawalRequest {
  userId: string;
  amountCents: number;
  destinationAccountId: string; // external bank/card reference
  idempotencyKey: string;
}

export interface WithdrawalResult {
  externalTransactionId: string;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  estimatedArrivalDate?: string;
}

export interface PaymentsAdapter {
  initiateDeposit(req: DepositRequest): Promise<DepositResult>;
  initiateWithdrawal(req: WithdrawalRequest): Promise<WithdrawalResult>;
  getTransactionStatus(externalTransactionId: string): Promise<{ status: string }>;
  handleWebhook(payload: unknown, signature: string): Promise<void>;
}

/** STUB implementation */
export const paymentsAdapter: PaymentsAdapter = {
  async initiateDeposit(req) {
    console.warn("[PAYMENTS STUB] initiateDeposit:", req.amountCents / 100);
    return {
      externalTransactionId: `stub_dep_${Date.now()}`,
      status: "COMPLETED",
      amountCents: req.amountCents,
    };
  },

  async initiateWithdrawal(req) {
    console.warn("[PAYMENTS STUB] initiateWithdrawal:", req.amountCents / 100);
    return {
      externalTransactionId: `stub_wit_${Date.now()}`,
      status: "PENDING",
    };
  },

  async getTransactionStatus(externalTransactionId) {
    console.warn("[PAYMENTS STUB] getTransactionStatus:", externalTransactionId);
    return { status: "COMPLETED" };
  },

  async handleWebhook(_payload, _signature) {
    throw new Error("Payment webhook handler not implemented");
  },
};
