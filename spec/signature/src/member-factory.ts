import type { Callable } from "@positron/utils";

import type {
  SpecMemberQuantify,
  SpecMethod,
  SpecProperty,
} from "./@x/spec-model";
import type { CallableSignature } from "./signature/callable-signature";

export type MemberFactory<TValue, TQuantity extends SpecMemberQuantify> = (
  key: PropertyKey,
) => TValue extends Callable
  ? | SpecMethod<PropertyKey, CallableSignature<TValue>, TQuantity>
    | SpecProperty<PropertyKey, TQuantity>
  : SpecProperty<PropertyKey, TQuantity>;
