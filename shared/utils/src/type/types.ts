import type { Type } from "./type";

/**
 * The {@link Types} constant defines a frozen lookup object mapping
 * capitalized type names to their corresponding {@link Type} string literals.
 *
 * @public
 */
export const Types = Object.freeze({
  Bigint: "bigint",
  Boolean: "boolean",
  Function: "function",
  Null: "null",
  Number: "number",
  Object: "object",
  String: "string",
  Symbol: "symbol",
  Undefined: "undefined",
} as const satisfies { [Key in Type as Capitalize<Key>]: Key });
