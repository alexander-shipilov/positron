import type { NumericPartClass } from "../part/numeric-part-class";

import type { Comparer } from "./comparer";
import type { ComparerImpl } from "./comparer-impl";

/**
 * The {@link ComparerClass} type represents a constructor for a
 * {@link Comparer} segment bound to {@link ComparerImpl}.
 *
 * @public
 */
export type ComparerClass = NumericPartClass<Comparer, ComparerImpl>;
