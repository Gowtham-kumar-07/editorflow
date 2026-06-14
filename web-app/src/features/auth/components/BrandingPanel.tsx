import { Users2, FolderKanban, FileText, BarChart2, type LucideIcon } from "lucide-react";
import { EditorFlowLogo } from "@/components/shared/EditorFlowLogo";

// ─────────────────────────────────────────────────────────────────────────────
// Feature list data
// ─────────────────────────────────────────────────────────────────────────────

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Users2,
    title: "Manage Clients",
    description: "Organize all your client relationships",
  },
  {
    icon: FolderKanban,
    title: "Track Projects",
    description: "Plan, assign and deliver on time",
  },
  {
    icon: FileText,
    title: "Generate Invoices",
    description: "Create and send professional invoices",
  },
  {
    icon: BarChart2,
    title: "Track Payments",
    description: "Stay on top of payments and dues",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FeatureItem
// ─────────────────────────────────────────────────────────────────────────────

function FeatureItem({ icon: Icon, title, description }: Feature) {
  return (
    <li className="flex items-start gap-3.5">
      {/* Icon box — frosted primary-tinted square matching the reference */}
      <span
        className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
        style={{ background: "rgba(99, 102, 241, 0.18)" }}
        aria-hidden="true"
      >
        <Icon className="h-6 w-6 text-indigo-300" strokeWidth={1.75} />
      </span>

      {/* Text */}
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-white leading-snug">
          {title}
        </span>
        <span className="text-xs text-white/50 leading-relaxed">
          {description}
        </span>
      </span>
    </li>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BrandingPanel
//
// The left half of the login split-screen.
//
// Visibility:
//   hidden on mobile and tablet (below lg breakpoint).
//   visible as a fixed-width column on lg and above.
//   This matches the requirement: "Show only on desktop (≥1024px)."
//
// Background:
//   Always dark — hardcoded hex values, never theme-sensitive tokens.
//   The panel must stay dark regardless of whether the right side is in
//   light or dark mode. Using Tailwind design-token classes like
//   `bg-background` would cause it to invert in light mode, breaking the
//   design. All colour values here are explicit.
//
// Decorative pattern:
//   A subtle diagonal line grid rendered via CSS `repeating-linear-gradient`
//   on an absolutely positioned overlay div at 4% opacity. This matches the
//   barely-visible line texture visible in the dark mode reference image,
//   particularly across the right half of the panel.
//
// Layout:
//   The panel is a full-height flex column:
//     - Logo anchored to top-left (no flex growth)
//     - Main content block (headline + subtitle + features) in the middle,
//       given `flex-1` with `flex flex-col justify-center` so it sits in
//       the vertical centre of the remaining space between logo and footer.
//     - Copyright pinned to bottom via `mt-auto` on the footer.
//
// Reusability:
//   This component is intentionally scoped to the auth layout. It is not
//   a general-purpose panel. If a similar dark branding surface is needed
//   elsewhere (e.g. an onboarding flow), it should be composed from the
//   same primitives (EditorFlowLogo, FeatureItem) rather than reusing this
//   component directly — the copy and feature list are login-page-specific.
// ─────────────────────────────────────────────────────────────────────────────

export function BrandingPanel() {
  return (
    <aside
      // Desktop only — hidden below lg
      className="relative hidden lg:flex lg:w-[44%] xl:w-[42%] flex-col overflow-hidden rounded-l-[32px]"
      aria-label="EditorFlow product overview"
      style={{
        // Two-stop gradient: deep navy top → purple-navy bottom
        // Matches both reference images (light mode: #0D1224→#1a1a3e,
        // dark mode: #0a0f1e→#16183a with purple tint bottom-right)
        background:
          "linear-gradient(160deg, #0d1224 0%, #0f1535 55%, #1a1040 100%)",
      }}
    >
      {/* ── Decorative diagonal line pattern ─────────────────────────────── */}
      {/*
        Matches the subtle parallel diagonal texture visible in the dark mode
        reference. Rendered as a CSS repeating-linear-gradient overlay so it
        requires zero images and zero JS.
        Opacity is intentionally very low (0.04) — it should be felt, not seen.
      */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(139,92,246,0.07) 0px, rgba(139,92,246,0.07) 1px, transparent 1px, transparent 28px)",
          maskImage:
            "linear-gradient(to bottom left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 60%)",
          WebkitMaskImage:
            "linear-gradient(to bottom left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 60%)",
        }}
      />

      {/* ── Subtle radial glow — bottom-left purple bloom ─────────────────── */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-96 w-96 -translate-x-1/4 translate-y-1/4"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(99,66,241,0.18) 0%, transparent 70%)",
        }}
      />

      {/* ── All content sits above the decorative layers ─────────────────── */}
      <div className="relative z-10 flex h-full flex-col px-10 py-10">

        {/* Logo — top-left */}
        <EditorFlowLogo size="lg" variant="full" onDark />

        {/* Centre content block — grows to fill space, centres vertically */}
        <div className="flex flex-1 flex-col justify-center gap-10">

          {/* Headline */}
          <div className="flex flex-col gap-1">
            <h1 className="text-[3rem] font-bold leading-tight tracking-tight text-white">
              All your projects.
              <br />
              All your clients.
            </h1>

            {/* Gradient line — "One powerful flow." */}
            <h1
              className="text-[2rem] font-bold leading-tight tracking-tight"
              style={{
                background:
                  "linear-gradient(90deg, #818cf8 0%, #a78bfa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              One powerful flow.
            </h1>
          </div>

          {/* Subtitle */}
          <p className="max-w-sm text-base leading-relaxed text-white/55">
            The complete CRM &amp; project management platform for video editing
            teams and creative agencies.
          </p>

          {/* Feature list */}
          <ul className="flex flex-col gap-5" role="list">
            {FEATURES.map((feature) => (
              <FeatureItem key={feature.title} {...feature} />
            ))}
          </ul>
        </div>

        {/* Footer copyright — pinned to bottom */}
        <footer>
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} EditorFlow. All rights reserved.
          </p>
        </footer>

      </div>
            <div
              className="absolute bottom-0 right-0 h-[700px] w-[700px] opacity-30 pointer-events-none"
              style={{
              background:
             "repeating-radial-gradient(circle at bottom right, transparent 0px,  transparent 38px,  rgba(99,102,241,.18) 39px,  rgba(99,102,241,.18) 40px)"
               }}
/>

    </aside>
  );
}
