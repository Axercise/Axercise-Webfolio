"use client";

interface CardBorderGlowProps {
  cardHovered: boolean;
  exploreHovered: boolean;
}

/**
 * Perimeter fading light comet starting directly at the Explore button
 * (bottom-right edge) and smoothly orbiting around the card border.
 */
export function CardBorderGlow({
  cardHovered,
  exploreHovered,
}: CardBorderGlowProps) {
  // Desktop card is 521×309 with 10px corner radius.
  // Path starts at bottom-right beside Explore (465, 308.5), sweeps around
  // the bottom-right corner -> up right edge -> top -> left -> bottom -> back to Explore.
  const perimeterPath =
    "M 465 308.5 L 511 308.5 A 9.5 9.5 0 0 0 520.5 299 L 520.5 10 A 9.5 9.5 0 0 0 511 0.5 L 10 0.5 A 9.5 9.5 0 0 0 0.5 10 L 0.5 299 A 9.5 9.5 0 0 0 10 308.5 L 465 308.5";

  const intensityClass = exploreHovered
    ? "opacity-100"
    : cardHovered
      ? "opacity-75"
      : "opacity-35";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-[1px] z-20 rounded-[10px] transition-opacity duration-500 ${intensityClass}`}
    >
      <svg
        viewBox="0 0 521 309"
        preserveAspectRatio="none"
        className="block h-full w-full overflow-visible"
        fill="none"
      >
        <defs>
          <filter
            id="card-border-bloom"
            x="-12%"
            y="-12%"
            width="124%"
            height="124%"
          >
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Layer 1: Wide soft bloom fade tail */}
        <path
          d={perimeterPath}
          pathLength={100}
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth={exploreHovered ? 4.5 : 3}
          strokeLinecap="round"
          filter="url(#card-border-bloom)"
          className="card-border-trace-tail transition-[stroke-width] duration-300"
        />

        {/* Layer 2: Medium fading light trail */}
        <path
          d={perimeterPath}
          pathLength={100}
          stroke="rgba(255, 255, 255, 0.58)"
          strokeWidth={exploreHovered ? 2.4 : 1.7}
          strokeLinecap="round"
          className="card-border-trace-mid transition-[stroke-width] duration-300"
        />

        {/* Layer 3: Crisp luminous leading head */}
        <path
          d={perimeterPath}
          pathLength={100}
          stroke="#ffffff"
          strokeWidth={exploreHovered ? 2.2 : 1.5}
          strokeLinecap="round"
          filter="url(#card-border-bloom)"
          className="card-border-trace-head transition-[stroke-width] duration-300"
        />
      </svg>
    </div>
  );
}
