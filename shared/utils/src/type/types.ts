import type { Type } from "./type";

/**
 * The {@link Types} enumeration specifies strings representing the name of the
 * built-in types.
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
