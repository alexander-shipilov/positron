import type { NumericPartClass } from "../part/numeric-part-class";

import type { Parser } from "./parser";
import type { ParserImpl } from "./parser-impl";

/**
 * The {@link ParserClass} type represents a constructor for a {@link Parser}
 * segment bound to {@link ParserImpl}.
 *
 * @public
 */
export type ParserClass = NumericPartClass<Parser, ParserImpl>;
