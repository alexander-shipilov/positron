import type { NumericPartClass } from "../part/numeric-part-class";

import type { MathValue } from "./math-value";
import type { MathValueImpl } from "./math-value-impl";

/**
 * @public
 */
export type MathValueClass = NumericPartClass<MathValue, MathValueImpl>;
