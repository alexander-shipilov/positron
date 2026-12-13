import type { FloatNumberToken } from "./float-number-token";
import type { IntegerNumberToken } from "./integer-number-token";

/**
 * The {@link NumberToken} type represents the union of
 * {@link FloatNumberToken} and {@link IntegerNumberToken}.
 *
 * @public
 */
export type NumberToken = FloatNumberToken | IntegerNumberToken;
