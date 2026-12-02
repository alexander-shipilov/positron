import type { NumericPartClass } from "../part/numeric-part-class";

import type { MathValue } from "./math-value";
import type { MathValueImpl } from "./math-value-impl";

/**
 * The {@link MathValueClass} type represents a constructor for a
 * {@link MathValue} segment bound to {@link MathValueImpl}.
 *
 * @public
 */
export type MathValueClass = NumericPartClass<MathValue, MathValueImpl>;
