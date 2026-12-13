import type { FalseFlag } from "./false-flag";
import type { TrueFlag } from "./true-flag";

/**
 * The {@link Flag} type represents a single-bit flag literal
 * ({@link TrueFlag} or {@link FalseFlag}).
 *
 * @public
 */
export type Flag = FalseFlag | TrueFlag;
