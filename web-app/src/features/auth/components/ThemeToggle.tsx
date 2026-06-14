"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/utils/cn";

// ─────────────────────────────────────────────────────────────────────────────
// ThemeToggle
//
// Matches the segmented pill control visible in the top-right corner of both
// the light and dark login designs.
//
// Design spec (from reference images):
//   - Two-segment pill: [☀ Light] [🌙 Dark]
//   - Active segment:   filled background, primary text
//   - Inactive segment: transparent background, muted text
//   - Container:        thin border, rounded-full, compact padding
//   - Light mode active: white pill with dark text inside a light-gray border
//   - Dark mode active:  dark filled pill with white text inside a dark border
//
// Hydration strategy:
//   next-themes resolves the theme after hydration. Reading `theme` or
//   `resolvedTheme` on the server always returns undefined, causing an SSR /
//   CSR mismatch if we conditionally render the active state immediately.
//
//   Fix: `mounted` state — we render both segments in a neutral state until
//   after the first client render, then apply the active highlight.
//   The outer shell (border, layout) is always rendered so there is no layout
//   shift; only the inner highlight is deferred.
// ─────────────────────────────────────────────────────────────────────────────

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Only mark as mounted after first client paint to avoid hydration mismatch.
  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div
      role="group"
      aria-label="Toggle theme"
      className={cn(
        "inline-flex items-center rounded-full p-0.5",
        // Border adapts to theme — light: gray-200, dark: white/10
        "border border-gray-200 dark:border-white/10",
        // Container background
        "bg-white/80 dark:bg-white/5",
        "backdrop-blur-sm",
        className,
      )}
    >
      {/* Light segment */}
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-pressed={isLight}
        aria-label="Switch to light mode"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5",
          "text-xs font-medium",
          "transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          isLight
            ? [
                // Active — light mode pill
                "bg-white text-gray-800",
                "shadow-sm",
              ]
            : [
                // Inactive
                "text-gray-400 dark:text-white/40",
                "hover:text-gray-600 dark:hover:text-white/60",
              ],
        )}
      >
        <Sun
          className={cn(
            "h-3.5 w-3.5 shrink-0",
            isLight ? "text-amber-500" : "text-current",
          )}
          aria-hidden="true"
        />
        <span>Light</span>
      </button>

      {/* Dark segment */}
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-pressed={isDark}
        aria-label="Switch to dark mode"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5",
          "text-xs font-medium",
          "transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          isDark
            ? [
                // Active — dark mode pill
                "bg-[#1e2433] text-white",
                "shadow-sm",
              ]
            : [
                // Inactive
                "text-gray-400 dark:text-white/40",
                "hover:text-gray-600 dark:hover:text-white/60",
              ],
        )}
      >
        <Moon
          className="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
        <span>Dark</span>
      </button>
    </div>
  );
}
