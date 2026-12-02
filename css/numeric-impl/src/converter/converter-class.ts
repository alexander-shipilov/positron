import type { NumericPartClass } from "../part/numeric-part-class";

import type { Converter } from "./converter";
import type { ConverterImpl } from "./converter-impl";
import type { ConverterOpts } from "./converter-opts";

/**
 * @public
 */
export type ConverterClass = NumericPartClass<
  Converter,
  ConverterImpl,
  [opts: ConverterOpts]
>;
