import type { NumericPartClass } from "../part/numeric-part-class";

import type { Comparer } from "./comparer";
import type { ComparerImpl } from "./comparer-impl";

/**
 * @public
 */
export type ComparerClass = NumericPartClass<Comparer, ComparerImpl>;
