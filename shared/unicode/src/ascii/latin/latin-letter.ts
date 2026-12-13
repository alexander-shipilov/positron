import type { LatinCapitalLetter } from "./latin-capital-letter";
import type { LatinSmallLetter } from "./latin-small-letter";

/**
 * The {@link LatinLetter} type represents a union of latin letters.
 *
 * @public
 */
export type LatinLetter = LatinCapitalLetter | LatinSmallLetter;
