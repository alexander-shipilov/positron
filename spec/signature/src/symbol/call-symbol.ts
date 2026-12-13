/**
 * The {@link CALL_SYMBOL} constant represents the unique symbol to store
 * call-signature.
 *
 * @public
 */
export const CALL_SYMBOL: unique symbol = Symbol("()");

/**
 * The {@link CallSymbol} type represents the unique symbol to store
 * call-signature.
 *
 * @public
 */
export type CallSymbol = typeof CALL_SYMBOL;
