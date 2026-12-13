import type { LatinLetterU, PlusSign } from "@positron/unicode";

import type { HexRange } from "../shared/hex-range";

/**
 * The {@link UnicodeRange} type represents a lookahead starting a CSS
 * `<unicode-range-token>` (`U+` or `u+` followed by a hex digit or `?`).
 *
 * @public
 */
export type UnicodeRange = [LatinLetterU, PlusSign, HexRange];
