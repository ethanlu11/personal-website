// Ethan Lu's monogram: an E with an L inside it. The L (spine and base) takes the
// current text color, so it flips with the theme; the two bars are green: the
// accent, or --mark-bar where it's set (the nav sets a brighter green over the
// hero photo).
// MARK_GREEN is the bar color on black, used by the link-preview image.
export const MARK_GREEN = "#4cb782";

export default function Mark({ size = 28, className = "" }: { size?: number; className?: string }) {
  const bar = { fill: "var(--mark-bar, var(--accent))" };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="18" y="14" width="16" height="72" fill="currentColor" />
      <rect x="18" y="70" width="64" height="16" fill="currentColor" />
      <rect x="40" y="14" width="42" height="16" style={bar} />
      <rect x="40" y="42" width="30" height="16" style={bar} />
    </svg>
  );
}
