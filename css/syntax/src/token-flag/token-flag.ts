import type { TokenFalseFlag } from "./token-false-flag";
import type { TokenTrueFlag } from "./token-true-flag";

/**
 * The {@link TokenFlag} type represents a single-bit flag literal
 * ({@link TokenTrueFlag} or {@link TokenFalseFlag}).
 *
 * @public
 */
export type TokenFlag = TokenFalseFlag | TokenTrueFlag;
