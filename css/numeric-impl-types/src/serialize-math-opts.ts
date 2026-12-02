/**
 * The {@link SerializeMathOpts} interface defines serialization
 * options for {@link @positron/css-numeric-types#MathValue} expressions.
 *
 * @public
 */
export interface SerializeMathOpts {
  /**
   * The {@link SerializeMathOpts.nested} property specifies
   * whether the serialized expression is nested inside an outer math
   * expression.
   */
  nested?: boolean;

  /**
   * The {@link SerializeMathOpts.parenLess} property specifies
   * whether outer parentheses or `calc(...)` wrapper should be omitted.
   */
  parenLess?: boolean;
}
