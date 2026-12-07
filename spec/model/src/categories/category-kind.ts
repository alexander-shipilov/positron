import type { CallableKind } from "./callable/callable-kind";
import type { ReferenceKind } from "./reference/reference-kind";
import type { TypedKind } from "./typed/typed-kind";

/**
 * The {@link CategoryKind} type represents the union of all structural
 * category discriminators.
 *
 * @public
 */
export type CategoryKind = CallableKind | ReferenceKind | TypedKind;

/**
 * The {@link CATEGORY_KIND} constant defines a frozen lookup object mapping
 * capitalized category names to their {@link CategoryKind} string literals.
 *
 * @public
 */
export const CATEGORY_KIND = Object.freeze({
  Callable: "callable",
  Reference: "reference",
  Typed: "typed",
} as const satisfies { [Key in CategoryKind as Capitalize<Key>]: Key });
