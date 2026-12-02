import type { AsciiRange } from "./ascii-range";
import type { NonAsciiRanges } from "./non-ascii-ranges";

/**
 * The {@link AsciiNonAsciiRanges} type holds compiled bitmask lookup tables
 * split into a direct-indexed ASCII table and a sorted non-ASCII boundary
 * table.
 *
 * @internal
 */
export type AsciiNonAsciiRanges = {
  ascii: AsciiRange;
  nonAscii: NonAsciiRanges;
};
