/**
 * Geolocation / Jurisdiction Adapter — STUB
 *
 * STATUS: Placeholder. Requires real geolocation provider + legal review.
 *
 * For production:
 * - Use MaxMind GeoIP2 or IP-API for IP-based jurisdiction detection
 * - Use Vercel Edge geolocation headers (request.geo) for Next.js
 * - Maintain a blocklist of restricted US states and jurisdictions
 *
 * Legal requirement: Skill-based competition with real-money entry fees
 * is regulated differently by state. Some US states (WA, ID, IA, etc.)
 * prohibit real-money skill games. This MUST be enforced before going live.
 *
 * DO NOT go live without proper legal review of jurisdiction enforcement.
 */

export interface JurisdictionCheck {
  ipAddress: string;
  countryCode: string;
  stateCode?: string;          // US state code (e.g. "CA", "WA")
  isAllowed: boolean;
  restrictionReason?: string;
}

// US states where real-money skill competitions are restricted
// This list must be maintained by legal counsel — not exhaustive
export const RESTRICTED_US_STATES = [
  "AZ", // Arizona
  "AR", // Arkansas
  "CT", // Connecticut
  "DE", // Delaware (some restrictions)
  "ID", // Idaho
  "IL", // Illinois (some restrictions)
  "IN", // Indiana (some restrictions)
  "LA", // Louisiana
  "MD", // Maryland (some restrictions)
  "MT", // Montana
  "SC", // South Carolina
  "SD", // South Dakota
  "TN", // Tennessee (some restrictions)
  "WA", // Washington
];

export interface GeolocationAdapter {
  checkJurisdiction(ipAddress: string): Promise<JurisdictionCheck>;
  isStateRestricted(stateCode: string): boolean;
}

/** STUB implementation — always allows (DO NOT USE IN PRODUCTION) */
export const geolocationAdapter: GeolocationAdapter = {
  async checkJurisdiction(ipAddress) {
    console.warn("[GEOLOCATION STUB] checkJurisdiction:", ipAddress, "— returning ALLOWED (STUB ONLY)");
    return {
      ipAddress,
      countryCode: "US",
      stateCode: "CA",
      isAllowed: true, // STUB: always allowed — MUST be replaced before production
    };
  },

  isStateRestricted(stateCode) {
    return RESTRICTED_US_STATES.includes(stateCode.toUpperCase());
  },
};
