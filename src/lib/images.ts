/**
 * Deterministic placeholder photography via Picsum.
 * Swap `img()` calls for real brand assets in /public when available —
 * the rest of the app only depends on this helper.
 */
export function img(seed: string, w = 1200, h = 1500) {
  return `https://picsum.photos/seed/alkama-${seed}/${w}/${h}`;
}
