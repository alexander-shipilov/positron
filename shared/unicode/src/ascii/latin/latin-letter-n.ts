import type { LatinCapitalLetterN } from "./latin-capital-letter-n";
import type { LatinSmallLetterN } from "./latin-small-letter-n";

/**
 * The {@link LatinLetterN} type represents either {@link LatinCapitalLetterN}
 * (`N`) or {@link LatinSmallLetterN} (`n`).
 *
 * @public
 */
export type LatinLetterN = LatinCapitalLetterN | LatinSmallLetterN;
