import type { LatinCapitalLetterT } from "./latin-capital-letter-t";
import type { LatinSmallLetterT } from "./latin-small-letter-t";

/**
 * The {@link LatinLetterT} type represents either {@link LatinCapitalLetterT}
 * (`T`) or {@link LatinSmallLetterT} (`t`).
 *
 * @public
 */
export type LatinLetterT = LatinCapitalLetterT | LatinSmallLetterT;
