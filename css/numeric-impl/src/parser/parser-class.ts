import type { NumericPartClass } from "../part/numeric-part-class";

import type { Parser } from "./parser";
import type { ParserImpl } from "./parser-impl";

/**
 * @public
 */
export type ParserClass = NumericPartClass<Parser, ParserImpl>;
