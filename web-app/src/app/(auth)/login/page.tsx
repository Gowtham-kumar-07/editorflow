import type { Metadata } from "next";
import { BrandingPanel } from "@/features/auth/components/BrandingPanel";
import { LoginCard } from "@/features/auth/components/LoginCard";

export const metadata: Metadata = {
  title: "Sign in",
};

/**
 * Login page — Sprint 1A production UI.
 *
 * Layout: full-height split-screen flex row.
 *   Left  → BrandingPanel  (desktop only, hidden below lg breakpoint)
 *   Right → LoginCard      (fills remaining width; full-width on mobile)
 *
 * This page is a pure layout compositor. It owns no UI of its own:
 *   - No brand mark (moved into BrandingPanel and LoginCard)
 *   - No heading or subtitle (owned by LoginCard)
 *   - No LoginForm directly (owned by LoginCard)
 *   - No Suspense boundary (owned by LoginCard, co-located with usage)
 *
 * Authentication logic, RHF, Zod, Supabase, and routing are untouched —
 * they remain inside LoginForm → auth.service.ts.
 */
export default function LoginPage() {
  return (
    <>
      {/* Left — dark branding panel, desktop only (hidden below lg) */}
      <BrandingPanel />

      {/* Right — theme-aware auth panel, full width on mobile */}
      <LoginCard />
    </>
  );
}
