/**
 * The {@link Range} type represents either a single numeric code
 * point or an inclusive `[start, end]` tuple of code points.
 *
 * @public
 */
export type Range = number | readonly [start: number, end: number];
