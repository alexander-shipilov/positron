import type { Nominal } from "@positron/utils";

/**
 * The {@link PackageKey} type represents a nominal npm package name string
 * conforming to `package-key.ebnf`.
 *
 * @public
 */
export type PackageKey = Nominal<string, { readonly 0: unique symbol }[0]>;
