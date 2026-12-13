/**
 * The {@link ClassifierRange} type represents either a single numeric code
 * point or an inclusive `[start, end]` tuple of code points.
 *
 * @public
 */
export type ClassifierRange = number | readonly [start: number, end: number];
