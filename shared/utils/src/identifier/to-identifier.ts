import { assert } from "../assert/assert";
import { error } from "../error/error";
import { debug } from "../utility/debug";
import { template } from "../utility/template";

import type { Identifier } from "./identifier";
import { isIdentifier } from "./is-identifier";

/**
 * The {@link toIdentifier} function validates that `value` is a valid
 * ECMAScript identifier and returns it narrowed to the nominal
 * {@link Identifier} type.
 *
 * @param value - The string value to convert to an {@link Identifier}.
 *
 * @returns The validated {@link Identifier} value.
 *
 * @throws `SyntaxError` If `value` is a reserved word or contains illegal
 * characters.
 *
 * @public
 */
export function toIdentifier(value: string): Identifier {
  return assert(value, isIdentifier, () =>
    error(template`${0} is not a valid identifier`(debug(value)), SyntaxError),
  );
}
