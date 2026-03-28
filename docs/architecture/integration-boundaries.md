# EdgeIQ — Integration Boundaries

All external service integrations are defined as adapter interfaces in `lib/adapters/`. Each adapter exports a stub implementation that logs a warning and returns a safe fallback. **None of these stubs are suitable for production use.**

---

## 1. Auth Provider

**Purpose:** User authentication and session management.

**Adapter:** Built into Next.js via `next-auth` v5 (`next-auth@5.0.0-beta.30`) + `@auth/prisma-adapter`.

**Current status:** ⚠️ Configured but not production-ready.
- `next-auth` and `@auth/prisma-adapter` are installed
- `bcryptjs` is available for credential hashing
- No `auth.ts` or `auth.config.ts` was found in the codebase during this review — the auth configuration has not been wired up
- No session guard is applied to any route or API handler

**What needs to be implemented:**
1. Create `auth.ts` with provider configuration (credentials, OAuth, or magic link)
2. Add `DATABASE_URL`, `NEXTAUTH_SECRET`, and provider-specific env vars
3. Apply session guards to `(app)` layout and all API routes
4. Add role check middleware to the `admin/` layout

**Recommended vendors:** For OAuth: Google, GitHub, Discord. For credential auth: use the built-in credentials provider with `bcryptjs`. For magic links: Resend + email OTP.

**Legal/compliance:** Authentication alone has no specific legal requirement, but it is the gateway for all KYC and jurisdiction enforcement.

---

## 2. KYC / Identity Verification

**Purpose:** Verify user identity before allowing real-money deposits or withdrawals above regulatory thresholds. Required for legal operation in most US jurisdictions.

**Adapter file:** `lib/adapters/kyc.adapter.ts`

**Current status:** ❌ STUB
- `initiateVerification()` — logs a warning, returns `status: "PENDING"` with a generated stub reference ID
- `getVerificationStatus()` — logs a warning, always returns `status: "PENDING"`
- `handleWebhook()` — throws `Error("KYC webhook handler not implemented")`

**Interface contract (already defined):**
```typescript
KYCAdapter {
  initiateVerification(req: KYCVerificationRequest): Promise<KYCVerificationResult>
  getVerificationStatus(externalReferenceId: string): Promise<KYCVerificationResult>
  handleWebhook(payload: unknown): Promise<{ userId: string; status: ... }>
}
```

**Recommended vendors:**
- Persona (recommended for US compliance, strong API)
- Onfido
- Jumio
- Stripe Identity

**What needs to be implemented:**
1. Choose a vendor and create a production implementation of `KYCAdapter`
2. Add webhook endpoint at e.g. `/api/webhooks/kyc`
3. On verification status change, update `User.verificationStatus` in DB
4. Block withdrawals over threshold for `UNVERIFIED` users
5. Store KYC reference IDs on the User record or a linked table

**Legal/compliance:** Real-money skill-based competition platforms operating in the United States are typically required to verify user identity (name, address, date of birth) before allowing withdrawals above $600/year due to IRS 1099 reporting obligations. Some states have additional identity requirements. Consult legal counsel.

---

## 3. Payment Processor (Deposits)

**Purpose:** Accept card and bank payments for wallet deposits.

**Adapter file:** `lib/adapters/payments.adapter.ts`

**Current status:** ❌ STUB
- `initiateDeposit()` — logs a warning, returns `status: "COMPLETED"` immediately (fake success)
- `initiateWithdrawal()` — logs a warning, returns `status: "PENDING"` (fake)
- `getTransactionStatus()` — always returns `status: "COMPLETED"`
- `handleWebhook()` — throws `Error("Payment webhook handler not implemented")`

**Interface contract (already defined):**
```typescript
PaymentsAdapter {
  initiateDeposit(req: DepositRequest): Promise<DepositResult>
  initiateWithdrawal(req: WithdrawalRequest): Promise<WithdrawalResult>
  getTransactionStatus(externalTransactionId: string): Promise<{ status: string }>
  handleWebhook(payload: unknown, signature: string): Promise<void>
}
```

The `DepositRequest` uses a `paymentMethodToken` pattern — the frontend tokenizes the card via the payment provider's SDK (e.g. Stripe Elements), then sends the token to the server. The server never handles raw card data.

**Recommended vendors:**
- Stripe (card payments, ACH, webhooks — most complete solution)
- Dwolla (ACH-focused, lower fees for bank transfers)

**What needs to be implemented:**
1. Choose vendor, implement `PaymentsAdapter`
2. Add deposit/withdrawal UI flow (currently no deposit or withdrawal UI exists)
3. Add webhook handler at e.g. `/api/webhooks/payments`
4. On successful deposit webhook: call `ledger.service.ts` to credit `USER_AVAILABLE`, create `Transaction` record
5. On successful withdrawal webhook: update `Transaction` to `COMPLETED`
6. Add idempotency key handling to prevent duplicate charges

**Legal/compliance:** Processing real-money payments may require PCI-DSS compliance (use hosted fields / tokenization, never handle raw card data). Depending on volume and structure, a money transmitter license may be required. Stripe and similar providers handle much of this, but consult legal counsel for your jurisdiction.

---

## 4. Payout / ACH Provider

**Purpose:** Disburse winnings to users' bank accounts or debit cards.

**Adapter file:** `lib/adapters/payments.adapter.ts` (shared with deposits via `initiateWithdrawal`)

**Current status:** ❌ STUB (see above)

**Recommended vendors:**
- Stripe Payouts / Stripe Connect (for sending money to verified users)
- Dwolla (ACH transfers, lower cost at volume)
- Hyperwallet or Tipalti (if international payouts are needed)

**What needs to be implemented:**
1. User must add and verify a bank account or debit card (linked to KYC identity)
2. Admin approves payout in admin UI (currently approval updates local React state only — no DB write)
3. On approval: call payout provider's API with the `destinationAccountId`
4. Handle webhook confirming transfer success or failure
5. Update `Payout.status` to `COMPLETED` or `FAILED` accordingly
6. Write `AuditLog` entry with action `PAYOUT_APPROVED`

**Legal/compliance:** ACH payments are subject to NACHA rules. Users must provide banking details that are verified against their KYC identity. Operators must comply with state-specific payout regulations.

---

## 5. Market Data Provider

**Purpose:** Fetch official closing prices used for contest resolution. This is the single most critical external dependency for contest integrity.

**Adapter file:** `lib/adapters/market-data.adapter.ts`

**Current status:** ❌ STUB
- `getCurrentPrice(symbol)` — returns hardcoded stub prices (BTC: $67,420.50, ETH: $3,521.40, AAPL: $189.24, SOL: $142.80, SPY: $524.50)
- `getClosingPrice(symbol, date, timeOfDay)` — delegates to `getCurrentPrice()` (no real historical data)
- `getStubPriceChange(symbol)` — returns hardcoded percentage change values for display

**Interface contract (already defined):**
```typescript
MarketDataAdapter {
  getCurrentPrice(symbol: string): Promise<PriceSnapshot>
  getClosingPrice(symbol: string, date: Date, timeOfDay: string): Promise<PriceSnapshot>
}
```

`PriceSnapshot` includes `priceCents`, `timestamp`, `source`, and `rawPayload` (the full API response, stored in `ContestResolution.sourceSnapshot` for audit).

**Recommended vendors:**
- Polygon.io (stocks + crypto, reliable closing prices)
- CoinGecko / CoinMarketCap (crypto only)
- Alpha Vantage (stocks)
- Tiingo (stocks)

**What needs to be implemented:**
1. Choose vendor(s) for each asset class
2. Implement `MarketDataAdapter` with real API calls
3. Add API key to environment variables
4. Wire `getClosingPrice()` into the resolution workflow
5. Store the full `rawPayload` in `ContestResolution.sourceSnapshot`
6. Implement retry logic and fallback for API failures during resolution

**Note:** The `officialDataSource` field on `Contest` identifies which method/source to use for that contest. The adapter should dispatch based on this value.

---

## 6. Geolocation / Jurisdiction Enforcement

**Purpose:** Detect the user's jurisdiction from their IP address and block access for users in restricted states/countries. This is a legal requirement for operating a real-money skill game in the US.

**Adapter file:** `lib/adapters/geolocation.adapter.ts`

**Current status:** ❌ STUB — **critically dangerous for production**
- `checkJurisdiction()` — logs a warning and **always returns `isAllowed: true`**. The comment says "STUB ONLY — MUST be replaced before production"
- `isStateRestricted()` — this function is correctly implemented and checks against `RESTRICTED_US_STATES`; however it is never called by any route

**Restricted US states list** (defined in the adapter — must be maintained by legal counsel, not exhaustive):
AZ, AR, CT, DE, ID, IL, IN, LA, MD, MT, SC, SD, TN, WA

**Interface contract (already defined):**
```typescript
GeolocationAdapter {
  checkJurisdiction(ipAddress: string): Promise<JurisdictionCheck>
  isStateRestricted(stateCode: string): boolean
}
```

**Recommended vendors / approaches:**
- Vercel Edge geolocation headers (`request.geo` in middleware) — zero cost if already on Vercel
- MaxMind GeoIP2 — industry standard, high accuracy, requires license
- IP-API — simpler, lower accuracy

**What needs to be implemented:**
1. Implement `checkJurisdiction()` with a real geolocation lookup
2. Add middleware (Next.js `middleware.ts`) that runs `checkJurisdiction()` on every request to `/(app)` and `/api/entries`
3. Block the entry submission flow for restricted jurisdictions
4. Also check `Contest.stateRestrictions[]` against the user's detected state (per-contest overrides)
5. Persist detected jurisdiction to `User.jurisdiction` on first login

**Legal/compliance:** This is not optional. Operating a real-money skill game in restricted US states without enforcement can result in criminal liability. Do not go live without implementing this and getting legal sign-off on the restricted state list.

---

## 7. Notifications (Email / Push)

**Purpose:** Notify users when contests open, lock, resolve, or when payouts are issued.

**Adapter file:** Not yet created.

**Current status:** ❌ Not implemented — no notification system of any kind exists.

**Recommended vendors:**
- Resend (email — clean API, good Next.js integration)
- SendGrid (email — established, higher volume)
- OneSignal or Expo Push (push notifications if a mobile app is added)

**What needs to be implemented:**
1. Create `lib/adapters/notifications.adapter.ts` with an interface for `sendEmail()` and optionally `sendPush()`
2. Wire notifications at key lifecycle points:
   - Contest opens → notify users who bookmarked it (future feature)
   - Contest results available → notify all entrants
   - Payout credited → notify winner with amount
   - Account suspended / KYC rejected → notify user
3. Include unsubscribe handling for email (CAN-SPAM compliance)

**Legal/compliance:** Email marketing must comply with CAN-SPAM (US) and GDPR (EU). Transactional emails (payout confirmations, account alerts) have lighter requirements than promotional emails.
