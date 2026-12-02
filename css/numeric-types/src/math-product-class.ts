import type { MathProduct } from "./math-product";
import type { Numberish } from "./numberish";

/**
 * The {@link MathProductClass} interface represents a class for creating
 * instances of {@link MathProduct}.
 *
 * @public
 */
export interface MathProductClass {
  /**
   * Creates a new {@link MathProduct} object representing the product of
   * the arguments passed into it.
   *
   * @remarks
   * Numeric arguments are wrapped into {@link UnitValue} objects with
   * the `"number"` unit. All arguments are stored as separate items in the
   * {@link MathProduct.values} property.
   *
   * @param args - One or more numbers or {@link NumericValue} objects.
   *
   * @throws `SyntaxError` If no arguments are passed.
   *
   * @throws `TypeError` If one or more arguments are non-finite numbers or if
   * the types of arguments cannot be combined into a product.
   */
  new (...args: Numberish[]): MathProduct;
}
