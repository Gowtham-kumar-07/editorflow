"use client";

import { Suspense } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { LoginForm } from "./LoginForm";
import { EditorFlowLogo } from "@/components/shared/EditorFlowLogo";

// ─────────────────────────────────────────────────────────────────────────────
// LoginCard
//
// The right half of the login split-screen layout.
//
// Responsibilities:
//   1. Owns the theme-switching surface (ThemeToggle top-right)
//   2. Sets the background colour that theme-switches (light: white, dark: near-black)
//   3. Centres the authentication content block both horizontally and vertically
//   4. Renders the EditorFlowLogo on mobile (BrandingPanel is hidden below lg)
//   5. Renders heading, subtitle, and the existing LoginForm — unmodified
//
// What it does NOT do:
//   - No authentication logic
//   - No form state
//   - No validation
//   - No routing
//   All of that lives inside LoginForm, which is imported and rendered as-is.
//
// Layout structure:
//
//   ┌──────────────────────────────────────────┐
//   │  [ThemeToggle]                  top-right │  ← absolute positioned
//   │                                           │
//   │         ┌────────────────────┐            │
//   │         │  [Logo] ← mobile   │            │  ← hidden on lg+
//   │         │                    │            │
//   │         │  Welcome back      │            │  ← centred vertically
//   │         │  Sign in to…       │            │    in the full panel
//   │         │                    │            │
//   │         │  [LoginForm]       │            │  ← untouched component
//   │         └────────────────────┘            │
//   │                                           │
//   └──────────────────────────────────────────┘
//
// Theme behaviour:
//   This panel IS theme-sensitive (unlike BrandingPanel which is always dark).
//   Light mode: bg-white, heading text-gray-900, subtitle text-gray-500
//   Dark mode:  bg-[#0f1117], heading text-white, subtitle text-gray-400
//
//   We use Tailwind's `dark:` variant classes throughout, driven by the
//   `class` strategy configured in tailwind.config.ts (darkMode: "class").
//   next-themes injects the `dark` class on <html> which activates them.
//
// Responsive:
//   Mobile/tablet (< lg):
//     - Full viewport width
//     - Vertically scrollable (overflow-y-auto)
//     - Logo shown at top of content block
//     - Content has generous horizontal padding (px-6) for small screens
//
//   Desktop (≥ lg):
//     - Fills remaining width after BrandingPanel (flex-1)
//     - Content capped at max-w-md (448px) and centred
//     - Logo hidden (shown by BrandingPanel instead)
// ─────────────────────────────────────────────────────────────────────────────

export function LoginCard() {
  return (
    <main
      className={[
        // Sizing — fill remaining width on desktop, full width on mobile
        "relative flex flex-1 flex-col",
        // Scroll — allow vertical scroll on short mobile screens
        "overflow-y-auto",
        // Background — white in light, near-black in dark
        "bg-white dark:bg-[#0f1117]",
        // Transition — smooth background switch when theme toggles
        "transition-colors duration-200",

        "rounded-r-[32px]"
      ].join(" ")}
    >
      {/* ── Theme toggle — absolute top-right ──────────────────────────── */}
      <div className="absolute right-6 top-6 z-10 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>

      {/* ── Centred content column ─────────────────────────────────────── */}
      {/*
        Outer wrapper centres horizontally via mx-auto + max-w.
        Vertical centering is achieved by the parent flex column:
        the wrapper itself has `my-auto` which pushes equal space above
        and below — works correctly whether the panel is taller or shorter
        than the content block.
        On short mobile viewports the outer `overflow-y-auto` on the parent
        kicks in, so content is scrollable rather than clipped.
      */}
      <div
        className={[
          "mx-auto w-full",
          // Horizontal padding — generous on mobile, comfortable on desktop
          "px-8 sm:px-12",
          // Max width cap — matches the ~440px width visible in the reference
          "max-w-[620px]",
          // Vertical centering within the flex parent
          "my-auto",
          
          // Vertical breathing room on short mobile screens
          "py-12 lg:py-0",
        ].join(" ")}
      >
        {/* ── Logo — mobile only (BrandingPanel hidden below lg) ───────── */}
        <div className="mb-8 flex justify-center lg:hidden">
          <EditorFlowLogo size="md" variant="full" onDark={false} />
        </div>

        {/* ── Heading block ─────────────────────────────────────────────── */}
        <div className="mb-12 flex flex-col gap-3 text-center">
          <h1
            className={[
              "text-[3rem] font-bold leading-tight tracking-tight",
              // Light: near-black. Dark: white.
              "text-gray-900 dark:text-white",
            ].join(" ")}
          >
            Welcome back
          </h1>
          <p
            className={[
              "text-sm",
              // Light: medium gray. Dark: lighter gray.
              "text-gray-500 dark:text-gray-400",
            ].join(" ")}
          >
            Sign in to your account to continue
          </p>
        </div>

        {/* ── Login form ────────────────────────────────────────────────── */}
        {/*
          LoginForm uses useSearchParams() internally so it requires a
          client boundary. It is already a "use client" component, but
          Suspense is still required when it is rendered inside a Server
          Component tree — wrapping here keeps the boundary explicit and
          prevents the Next.js build warning.
        */}
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
