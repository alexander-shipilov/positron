import type { LatinCapitalLetterA } from "./latin-capital-letter-a";
import type { LatinSmallLetterA } from "./latin-small-letter-a";

/**
 * The {@link LatinLetterA} type represents either {@link LatinCapitalLetterA}
 * (`A`) or {@link LatinSmallLetterA} (`a`).
 *
 * @public
 */
export type LatinLetterA = LatinCapitalLetterA | LatinSmallLetterA;
