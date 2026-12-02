import { never } from "@positron/utils";

import type { NumNumericValue } from "./@x/css-numeric-types";
import type { Parser } from "./parser/parser";
import type { ParserImpl } from "./parser/parser-impl";
import { NumericPart } from "./part/numeric-part";

/**
 * The {@link NumericParser} class implements CSS string parsing for
 * `CssNumericValue`.
 *
 * @public
 */
export class NumericParser extends NumericPart<ParserImpl> implements Parser {
  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.parse}
   */
  public parse(textCss: string): NumNumericValue {
    // Parse a component value from `textCss` and reify into a `CssNumericValue`
    //
    // https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-parse
    //
    // eslint-disable-next-line @typescript-eslint/no-meaningless-void-operator
    return never(void [textCss]);
  }
}
