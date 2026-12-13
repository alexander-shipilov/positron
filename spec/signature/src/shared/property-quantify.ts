import type {
  IsIndexKey,
  IsNever,
  IsOptionalKey,
  KeyOf,
} from "@positron/utils";

import type {
  SpecNever,
  SpecQuantifyOne,
  SpecQuantifyZeroMore,
  SpecQuantifyZeroOne,
} from "../@x/spec-model";

/**
 * The {@link PropertyQuantify} constructs a literal type that represents a
 * quantifier of the passed property `TKey`. This is one of
 * {@link @positron/spec-model#Quantify} of the
 *
 * @public
 */
export type PropertyQuantify<TTarget, TKey extends KeyOf<TTarget>> =
  IsNever<TTarget> extends true
    ? SpecNever
    : IsNever<TKey> extends true
      ? SpecNever
      : IsIndexKey<TKey> extends true
        ? SpecQuantifyZeroMore
        : IsOptionalKey<TTarget, TKey> extends true
          ? SpecQuantifyZeroOne
          : SpecQuantifyOne;
