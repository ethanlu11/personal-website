// Ethan Lu's monogram: an E with an L inside it. The L (spine and base) takes the
// current text color, so it flips with the theme; the two bars take the accent.
// `mono` draws the whole mark in the text color, as over the hero photo.
// MARK_BLUE is the original bar color, still used by the link-preview image and favicon.
export const MARK_BLUE = "#1F4FD8";

export default function Mark({
  size = 28,
  className = "",
  mono = false,
}: {
  size?: number;
  className?: string;
  mono?: boolean;
}) {
  const bar = { fill: mono ? "currentColor" : "var(--accent)" };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="18" y="14" width="16" height="72" fill="currentColor" />
      <rect x="18" y="70" width="64" height="16" fill="currentColor" />
      <rect x="40" y="14" width="42" height="16" style={bar} />
      <rect x="40" y="42" width="30" height="16" style={bar} />
    </svg>
  );
}
