import { debug, error, never, template } from "@positron/utils";

import { isTermLike } from "./is-term-like";

/**
 * The {@link toTerm} function converts the passed `value` to a valid term.
 *
 * @param value - The string to be converted to a term.
 *
 * @returns The validated term string.
 *
 * @throws `TypeError` If `value` is an empty string, or a string that
 * begins or ends with whitespace characters.
 *
 * @internal
 */
export function toTerm<TValue extends Lowercase<string>>(
  value: TValue,
): TValue {
  return isTermLike(value)
    ? value
    : never(
        error(
          template`${0} cannot be used as a term.`(debug(value)),
          TypeError,
        ),
      );
}
