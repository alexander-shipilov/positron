import type { TypeBigint } from "./type-bigint";
import type { TypeBoolean } from "./type-boolean";
import type { TypeFunction } from "./type-function";
import type { TypeNull } from "./type-null";
import type { TypeNumber } from "./type-number";
import type { TypeObject } from "./type-object";
import type { TypeString } from "./type-string";
import type { TypeSymbol } from "./type-symbol";
import type { TypeUndefined } from "./type-undefined";

/**
 * The {@link Type} type represents a union of the names of built-in types.
 *
 * @public
 */
export type Type =
  | TypeBigint
  | TypeBoolean
  | TypeFunction
  | TypeNull
  | TypeNumber
  | TypeObject
  | TypeString
  | TypeSymbol
  | TypeUndefined;

/**
 * The {@link TYPE} constant defines a frozen lookup object mapping
 * capitalized type names to their corresponding {@link Type} string literals.
 *
 * @public
 */
export const TYPE = Object.freeze({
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
