/**
 * The {@link NumericalSign} type represents the explicit sign character
 * literals of a numeric CSS token.
 *
 * @public
 */
export type NumericalSign = "-" | "+";

/**
 * The {@link NUMERICAL_SIGN} constant defines frozen explicit sign literals
 * for numeric CSS tokens.
 *
 * @public
 */
export const NUMERICAL_SIGN = Object.freeze({
  Minus: "-",
  Plus: "+",
} as const satisfies Record<string, NumericalSign>);
