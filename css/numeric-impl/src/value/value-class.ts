import type { NumericPartClass } from "../part/numeric-part-class";

import type { Value } from "./value";
import type { ValueImpl } from "./value-impl";

/**
 * The {@link ValueClass} type represents a constructor for a {@link Value}
 * segment bound to {@link ValueImpl}.
 *
 * @public
 */
export type ValueClass = NumericPartClass<Value, ValueImpl>;
