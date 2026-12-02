import type { KeyOf } from "@positron/utils";

import type { Prefix } from "./prefix";
import type { PrefixedKey } from "./prefixed-key";

/**
 * The {@link PickPrefixed} type creates a type by selecting properties from
 * `TTarget` whose names begin with the specified prefix `TPrefix` and then
 * removing that prefix from their names.
 *
 * @example
 * ```ts
 *  import type { PickPrefixed } from "@positron/prefixed";
 *
 *  type Props = { bar: unknown, foo: unknown, "foo-bar": unknown }
 *
 *  type PropsPrefixedByFoo = PickPrefixed<"foo", Props>;
 *  // { bar: unknown }
 * ```
 *
 * @typeParam TPrefix - The prefix.
 *
 * @typeParam TTarget - The type to pick the prefixed props from.
 *
 * @public
 */
export type PickPrefixed<TPrefix extends Prefix, TTarget extends object> = {
  [
    Key in KeyOf<TTarget, string> as Key extends PrefixedKey<
      TPrefix,
      infer Unprefixed
    >
      ? Unprefixed
      : never
  ]: TTarget[Key];
};
