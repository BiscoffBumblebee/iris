/**
 * Pattern slug lookup helpers (ADR-0018).
 *
 * Pure functions over the public pattern library. The /library page uses them to
 * resolve a `/library#<slug>` deep link (card 1.1.2) to a real pattern before
 * scrolling, and to reject an unknown or malformed fragment. Kept in the lib
 * layer and dependency-free so they are unit-testable without React or the DOM.
 */

/** The minimal shape these helpers need; real patterns carry more fields. */
export type SluggedPattern = { slug: string };

/** True when `slug` names a pattern present in `patterns`. Empty/whitespace → false. */
export function isKnownSlug(patterns: readonly SluggedPattern[], slug: string): boolean {
  if (!slug) return false;
  return patterns.some((p) => p.slug === slug);
}

/** Return the pattern whose slug matches, or `undefined` when none does. */
export function findPatternBySlug<T extends SluggedPattern>(
  patterns: readonly T[],
  slug: string
): T | undefined {
  if (!slug) return undefined;
  return patterns.find((p) => p.slug === slug);
}
