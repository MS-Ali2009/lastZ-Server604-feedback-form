/**
 * Parse a hex color string to an [r, g, b] tuple.
 * Returns a default fallback if the input is not a valid hex color.
 */
export function hexToRgb(hex, fallback = [124, 58, 237]) {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return fallback;
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}
