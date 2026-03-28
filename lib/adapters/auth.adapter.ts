/**
 * Auth Adapter — STUB
 *
 * STATUS: Placeholder. Requires real auth provider configuration.
 *
 * For production, configure one of:
 * - Auth.js (next-auth) with Google/GitHub OAuth
 * - Auth.js with email/password via database adapter
 * - Clerk (recommended for fast setup with embedded auth UI)
 *
 * This stub provides type-safe interfaces for auth operations
 * that the rest of the app uses, so swapping providers only
 * requires updating this adapter.
 */

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
}

export interface AuthSession {
  user: AuthUser;
  expires: string;
}

/**
 * STUB: Get current session
 * Replace with: import { auth } from "@/auth" (next-auth v5)
 */
export async function getSession(): Promise<AuthSession | null> {
  // STUB: Returns null (unauthenticated)
  // In production: return await auth()
  console.warn("[AUTH STUB] getSession() called — returning null");
  return null;
}

/**
 * STUB: Require authentication — redirects if not authenticated
 * Use in server components/actions that require auth
 */
export async function requireAuth(): Promise<AuthUser> {
  const session = await getSession();
  if (!session?.user) {
    // In production: redirect('/login')
    throw new Error("Authentication required");
  }
  return session.user;
}
