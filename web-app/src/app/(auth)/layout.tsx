import type { Metadata } from "next";

/**
 * Auth route group layout.
 *
 * Responsibilities:
 *   - Provides a full-viewport-height, full-width container
 *   - Sets overflow-hidden to prevent any scroll on the shell itself
 *     (each panel manages its own scrolling internally if needed)
 *   - Renders children with no centering, no max-width, no padding
 *     so that page.tsx has complete control over the split-screen layout
 *
 * What was removed from the original:
 *   - `items-center justify-center`  — was centering a small card; not
 *     compatible with a full-bleed split-screen
 *   - `px-4`                         — horizontal padding that would indent
 *     the panel edges away from the viewport
 *   - `<div className="w-full max-w-sm">` — was constraining children to
 *     384px; the new layout must fill the full viewport width
 */

/*
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {children}
    </div>
  );
}*/
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen bg-slate-100 dark:bg-[#050814] p-8">
      <div className="mx-auto h-[calc(100vh-64px)] max-w-[1200px]">
        <div className="flex h-full overflow-hidden rounded-[32px] shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  );
}