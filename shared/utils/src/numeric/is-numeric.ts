import type { Numeric } from "@positron/types";

import { typeOf } from "../type/type-of";
import { Types } from "../type/types";

/**
 * The {@link isNumeric} function determines whether the passed `maybeNumeric`
 * is a {@link @positron/types#Numeric}.
 *
 * @param maybeNumeric - The value to be tested for being a
 * {@link @positron/types#Numeric}.
 *
 * @returns The boolean value `true` if the given `maybeNumeric` is a
 * {@link @positron/types#Numeric}. Otherwise, `false`.
 *
 * @public
 */
export function isNumeric(maybeNumeric: unknown): maybeNumeric is Numeric {
  const maybeNumericType = typeOf(maybeNumeric);

  return (
    maybeNumericType === Types.Bigint || //
    maybeNumericType === Types.Number
  );
}
