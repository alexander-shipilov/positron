/**
 * The {@link NonAsciiRanges} type represents a flat sorted typed array of
 * interleaved `[point0, flags0, point1, flags1, ...]` boundary pairs for code
 * points `>= 0x80`.
 *
 * @internal
 */
export type NonAsciiRanges = Int32Array;
