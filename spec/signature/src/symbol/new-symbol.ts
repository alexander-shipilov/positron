/**
 * The {@link NEW_SYMBOL} constant represents the unique symbol to store
 * new-signature.
 *
 * @public
 */
export const NEW_SYMBOL: unique symbol = Symbol("new()");

/**
 * The {@link NewSymbol} type represents the unique symbol to store
 * new-signature.
 *
 * @public
 */
export type NewSymbol = typeof NEW_SYMBOL;
