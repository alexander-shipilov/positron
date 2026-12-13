import type { LatinCapitalLetterP } from "./latin-capital-letter-p";
import type { LatinSmallLetterP } from "./latin-small-letter-p";

/**
 * The {@link LatinLetterP} type represents either {@link LatinCapitalLetterP}
 * (`P`) or {@link LatinSmallLetterP} (`p`).
 *
 * @public
 */
export type LatinLetterP = LatinCapitalLetterP | LatinSmallLetterP;
