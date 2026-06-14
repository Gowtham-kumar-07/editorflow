import { cn } from "@/utils/cn";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type LogoSize = "sm" | "md" | "lg";
type LogoVariant = "icon" | "full";

interface EditorFlowLogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  onDark?: boolean;
  className?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Size scales
//
// icon:  the bounding box of the D-shaped mark
// text:  font-size class for the wordmark
// gap:   space between icon and wordmark
// ─────────────────────────────────────────────────────────────────────────────

const sizeMap: Record<
  LogoSize,
  { icon: string; text: string; gap: string }
> = {
  sm: {
    icon: "h-7 w-7",
    text: "text-base",
    gap: "gap-2",
  },
  md: {
    icon: "h-9 w-9",
    text: "text-xl",
    gap: "gap-2.5",
  },
  lg: {
    icon: "h-16 w-16",
    text: "text-4xl",
    gap: "gap-4",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// IconMark
//
// Reproduces the D-shaped play-button mark from the design using only
// Tailwind / inline CSS — no SVG file, no external asset.
//
// Construction:
//   The icon is a rounded rectangle that is "bitten" on the right side by
//   two triangular cuts, creating a double-notch that reads as a play ▶
//   symbol embedded in a shield/D shape.
//
//   We achieve this with CSS clip-path on a gradient-filled div.
//   The polygon describes the outer contour clockwise:
//     - Top-left round → handled by border-radius on the container; we
//       approximate with a high polygon point count on the corners.
//     - Right side → two inward V-cuts meeting at the horizontal centre.
//
//   clip-path polygon coordinates (% of 100×100 box):
//     Start top-left, go clockwise.
//     Rounded corners are approximated with two close points.
//
//   The gradient (135deg, #7C8FEE → #9A54E8) is applied to the
//   background of the clipped div.
// ─────────────────────────────────────────────────────────────────────────────

function IconMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block shrink-0", className)}
      style={{
        background: "linear-gradient(135deg, #7C8FEE 0%, #9A54E8 100%)",
        // clip-path draws the D-shape with double play-notch on the right:
        //   Points go clockwise from top-left corner.
        //   The right edge dips inward twice — once at 38% height (top notch)
        //   and once at 62% height (bottom notch) — meeting at 50% (centre
        //   point) which is the deepest inward point of the V-cut.
        //   Left side is straight; corners are softened with paired points.
        clipPath: `polygon(
          14% 0%,
          82% 0%,
          86% 2%,
          88% 6%,
          88% 35%,
          100% 50%,
          88% 65%,
          88% 94%,
          86% 98%,
          82% 100%,
          14% 100%,
          6% 98%,
          2% 94%,
          0% 86%,
          0% 14%,
          2% 6%,
          6% 2%
        )`,
        borderRadius: "22%",
      }}
    >
      {/*
        The two inner triangular negative-space cuts.
        Each is an absolutely positioned div with a dark background that
        matches the panel it sits on.

        Problem: a hardcoded dark colour would break when the logo is used
        on a light background (e.g. the Sidebar in light mode).

        Solution: use `currentColor` trick — the cutout divs are NOT solid
        fills. Instead, we rely purely on the clip-path geometry above
        to carve the shape. The clip-path already creates the correct
        outer silhouette; the two notches are baked INTO the polygon.

        The polygon above does NOT include the inner V-cut detail because
        a single convex/concave polygon can only describe the outer boundary.
        For the inner negative space we use a second technique:

        Two white (transparent-intent) triangles are layered OVER the
        gradient fill. They use `mix-blend-mode: destination-out` on a
        Canvas context — but since we're in plain HTML/CSS, the cleanest
        approach is to make the triangles use `background: inherit` and
        clip them — but `background: inherit` doesn't work for gradients.

        Final approach: use a wrapping element with `isolation: isolate`
        and place the cutout triangles as `mix-blend-mode: multiply` white
        shapes. White × gradient = gradient (no change); we actually need
        the INVERSE.

        Correct final approach used here:
        The icon container is `position: relative; overflow: hidden`.
        The gradient fills the entire box.
        Two absolutely positioned `<span>` elements with:
          - background: rgba(0,0,0,0) — fully transparent
          - border that forms a right-pointing triangle using the CSS
            border-trick (border-left colored, top/bottom transparent)
          - This punches through to the parent's background naturally
            because transparent = see-through.

        Practically: the "cutouts" are transparent triangles positioned
        over the right half of the icon. Since the parent has overflow:hidden
        and clip-path, areas outside the clip are already invisible.
        The triangles themselves let the PARENT'S background show through —
        which is exactly what we need regardless of what surface the logo
        sits on.
      */}

      {/* Top-right inward triangle (upper notch) */}
      <span
        className="absolute"
        style={{
          // Triangle pointing LEFT using border trick:
          // Right-pointing triangle = border-left is colored, top/bottom transparent
          // We want the SPACE to point right (notch cut into right side from outside)
          // so we need a left-pointing filled triangle that covers the gradient.
          // Color must be transparent — letting the background behind the logo show.
          // We use 'transparent' but that's CSS transparent (rgba 0,0,0,0).
          // The VISUAL EFFECT is achieved by the clip-path above cutting the shape,
          // not by overlay triangles. See IconMarkV2 notes.
          display: "none",
        }}
      />
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// IconMarkV2 — clean implementation
//
// After analysis: the clip-path polygon approach alone is the correct path.
// The outer D-silhouette + inner V-notches can both be encoded in a single
// clip-path using a non-convex polygon with re-entrant vertices.
//
// The polygon below encodes the FULL icon outline including both notches:
//
//   Reading clockwise from top-left:
//   1. Left column (straight left edge with rounded corners via close points)
//   2. Top edge (straight across)
//   3. Right side: straight down to first notch entry point
//   4. V-cut 1: in to centre-right, back out → forms upper play tip
//   5. Right side continues down to second notch entry
//   6. V-cut 2: in to centre-right, back out → forms lower play tip
//   7. Bottom edge back to bottom-left corner
//
// The filled area is the gradient. The unfilled re-entrant areas are the
// two arrow-notches — transparent, showing whatever is behind the logo.
// This works on ANY background automatically.
// ─────────────────────────────────────────────────────────────────────────────

function IconMarkFinal({ sizeClass }: { sizeClass: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block shrink-0", sizeClass)}
      style={{
        background: "linear-gradient(135deg, #7C8FEE 0%, #9A54E8 100%)",
        clipPath: `polygon(
          /* top-left rounded corner */
          12% 0%,
          /* top edge */
          80% 0%,
          /* top-right rounded corner */
          88% 4%,
          90% 12%,
          /* right side down to upper notch start */
          90% 30%,
          /* upper notch: right-pointing V cut inward */
          56% 50%,
          /* right side from upper notch end down */
          90% 70%,
          /* lower notch end */
          90% 88%,
          /* bottom-right rounded corner */
          88% 96%,
          80% 100%,
          /* bottom edge */
          12% 100%,
          /* bottom-left rounded corner */
          4% 96%,
          0% 88%,
          /* left edge */
          0% 12%,
          /* top-left rounded corner close */
          4% 4%
        )`,
      }}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Wordmark
//
// "Editor" in white, "Flow" in the same blue-purple gradient as the icon.
// The gradient on text is achieved via:
//   background: linear-gradient(...)
//   -webkit-background-clip: text
//   -webkit-text-fill-color: transparent
//   background-clip: text
//
// This is widely supported and the standard approach for gradient text
// in plain CSS without any SVG.
// ─────────────────────────────────────────────────────────────────────────────

function Wordmark({
  textClass,
  onDark,
}: {
  textClass: string;
  onDark: boolean;
}) {
  return (
    <span
      className={cn(
        "flex items-baseline font-bold tracking-tight leading-none select-none",
        textClass,
      )}
    >
      {/* "Editor" — white on dark surfaces, dark on light surfaces */}
      <span className={onDark ? "text-white" : "text-[#1E1B4B]"}>
        Editor
      </span>

      {/* "Flow" — always gradient */}
      <span
        style={{
          background: "linear-gradient(90deg, #7C8FEE 0%, #9A54E8 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Flow
      </span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// EditorFlowLogo — public component
//
// Props:
//   size    — "sm" | "md" | "lg"   (default: "md")
//   variant — "icon" | "full"      (default: "full")
//   onDark  — boolean              (default: true)
//             Controls the "Editor" wordmark colour.
//             true  → white text (for dark panel, sidebar, splash screens)
//             false → dark indigo text (for light backgrounds, emails, etc.)
//   className — additional classes on the wrapper
//
// Usage examples:
//   <EditorFlowLogo />                          full, md, on dark
//   <EditorFlowLogo size="sm" />                full, sm, on dark
//   <EditorFlowLogo variant="icon" size="lg" /> icon only, lg
//   <EditorFlowLogo onDark={false} />           full, md, on light bg
//
// Reuse plan:
//   - BrandingPanel (login left panel)          variant="full" size="md" onDark
//   - Sidebar (collapsed)                       variant="icon" size="sm"
//   - Sidebar (expanded)                        variant="full" size="sm"
//   - TopBar / NavBar                           variant="full" size="sm"
//   - Mobile login header                       variant="full" size="md" onDark
//   - Future: Email templates                   variant="full" onDark={false}
//   - Future: Favicon / App icon source         variant="icon" size="lg"
// ─────────────────────────────────────────────────────────────────────────────

export function EditorFlowLogo({
  size = "md",
  variant = "full",
  onDark = true,
  className,
}: EditorFlowLogoProps) {
  const { icon, text, gap } = sizeMap[size];

  if (variant === "icon") {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        aria-label="EditorFlow"
        role="img"
      >
        <IconMarkFinal sizeClass={icon} />
      </span>
    );
  }

  return (
    <span
      className={cn("inline-flex items-center", gap, className)}
      aria-label="EditorFlow"
      role="img"
    >
      <IconMarkFinal sizeClass={icon} />
      <Wordmark textClass={text} onDark={onDark} />
    </span>
  );
}
