/**
 * KYC / Identity Verification Adapter — STUB
 *
 * STATUS: Placeholder. Requires licensed KYC vendor integration.
 *
 * For production, integrate one of:
 * - Persona (recommended for US compliance)
 * - Onfido
 * - Jumio
 * - Stripe Identity
 *
 * Legal requirement: Real-money competition platforms operating in regulated
 * jurisdictions MUST perform identity verification before allowing withdrawals
 * above certain thresholds. Consult legal counsel for your specific jurisdiction.
 *
 * This adapter defines the interface contract so the rest of the app
 * can call KYC operations without knowing the underlying vendor.
 */

export interface KYCVerificationRequest {
  userId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO date
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string; // ISO 3166-1 alpha-2
  documentType: "PASSPORT" | "DRIVERS_LICENSE" | "STATE_ID";
}

export interface KYCVerificationResult {
  externalReferenceId: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "NEEDS_REVIEW";
  rejectionReasons?: string[];
}

export interface KYCAdapter {
  initiateVerification(req: KYCVerificationRequest): Promise<KYCVerificationResult>;
  getVerificationStatus(externalReferenceId: string): Promise<KYCVerificationResult>;
  handleWebhook(payload: unknown): Promise<{ userId: string; status: KYCVerificationResult["status"] }>;
}

/** STUB implementation — always returns PENDING */
export const kycAdapter: KYCAdapter = {
  async initiateVerification(req) {
    console.warn("[KYC STUB] initiateVerification called for user:", req.userId);
    return {
      externalReferenceId: `stub_kyc_${req.userId}_${Date.now()}`,
      status: "PENDING",
    };
  },

  async getVerificationStatus(externalReferenceId) {
    console.warn("[KYC STUB] getVerificationStatus called:", externalReferenceId);
    return {
      externalReferenceId,
      status: "PENDING",
    };
  },

  async handleWebhook(payload) {
    console.warn("[KYC STUB] handleWebhook called — ignoring");
    throw new Error("KYC webhook handler not implemented");
  },
};
