import type { StringLike } from "../string/string-like";
import { stringify } from "../string/stringify";

/**
 * The {@link template} function creates a function to format a template string
 * with the passed arguments.
 *
 * @example
 * ```ts
 * import { template } from "@positron/utils";
 *
 * const message = template`${0}, ${1} world!`;
 *
 * console.log(message("Hello", "brave new"));
 * // >> "Hello, brave new world!"
 *
 * console.log(message("Goodbye", "cruel"));
 * // >> "Goodbye, cruel world!"
 * ```
 *
 * @param parts - String parts.
 *
 * @param indexes - Argument indexes.
 *
 * @returns A template formatting function.
 *
 * @public
 */
export function template(
  parts: TemplateStringsArray,
  ...indexes: readonly number[]
): (...args: readonly StringLike[]) => string {
  const { length } = indexes;

  return (...args: StringLike[]): string =>
    parts.reduce(
      (acc, part, index) =>
        acc + part + (index < length ? stringify(args[indexes[index]]) : ""),
      "",
    );
}
