/**
 * The {@link CodeRange} type represents either a single numeric code point
 * or an inclusive `[start, end]` tuple of code points.
 *
 * @public
 */
export type CodeRange = number | readonly [start: number, end: number];
