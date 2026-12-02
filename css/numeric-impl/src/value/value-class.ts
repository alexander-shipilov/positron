import type { NumericPartClass } from "../part/numeric-part-class";

import type { Value } from "./value";
import type { ValueImpl } from "./value-impl";

/**
 * @public
 */
export type ValueClass = NumericPartClass<Value, ValueImpl>;
