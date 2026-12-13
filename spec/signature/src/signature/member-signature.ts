import type { Callable } from "@positron/utils";

import type {
  SpecMemberQuantify,
  SpecMethod,
  SpecProperty,
} from "../@x/spec-model";

import type { CallableSignature } from "./callable-signature";

/**
 * @public
 */
export type MemberSignature<
  TKey extends PropertyKey,
  TValue,
  TQuantity extends SpecMemberQuantify,
> = TValue extends Callable
  ? | SpecMethod<TKey, CallableSignature<TValue>, TQuantity>
    | SpecProperty<TKey, TQuantity>
  : SpecProperty<TKey, TQuantity>;
