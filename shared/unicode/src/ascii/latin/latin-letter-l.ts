import type { LatinCapitalLetterL } from "./latin-capital-letter-l";
import type { LatinSmallLetterL } from "./latin-small-letter-l";

/**
 * The {@link LatinLetterL} type represents either {@link LatinCapitalLetterL}
 * (`L`) or {@link LatinSmallLetterL} (`l`).
 *
 * @public
 */
export type LatinLetterL = LatinCapitalLetterL | LatinSmallLetterL;
