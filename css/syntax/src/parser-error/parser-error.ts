import { template } from "@positron/utils";

import type { CssParserError, CssParserErrorName } from "../@x/syntax-spec";
import type { InputLocation } from "../input-location/input-location";

const format = template`${0} at ${1}:${2}`;

/**
 *
 */
export class ParserError extends SyntaxError implements CssParserError {
  public readonly column: number;

  public readonly index: number;

  public readonly line: number;

  public readonly name: CssParserErrorName;

  public get message(): string {
    return format(this.message, this.line, this.column);
  }

  public constructor(name: CssParserErrorName, location: InputLocation) {
    super();

    this.name = name;
    this.index = location.index;
    this.column = location.column;
    this.line = location.line;
  }
}
