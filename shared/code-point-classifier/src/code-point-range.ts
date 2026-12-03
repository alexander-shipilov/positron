/**
 * The {@link CodePointRange} type represents either a single numeric code
 * point or an inclusive `[start, end]` tuple of code points.
 *
 * @public
 */
export type CodePointRange = number | readonly [start: number, end: number];
