import type { KeyOf } from "@positron/utils";

import type {
  SpecIndexer,
  SpecMemberQuantify,
  SpecQuantify,
  SpecQuantifyZeroMore,
} from "../@x/spec-model";
import type { PropertyQuantify } from "../shared/property-quantify";

import type { MemberSignature } from "./member-signature";

/**
 * @public
 */
export type PropSignature<TTarget, TKey extends KeyOf<TTarget>> =
  PropertyQuantify<TTarget, TKey> extends infer Quantify extends SpecQuantify
    ? Quantify extends SpecQuantifyZeroMore
      ? SpecIndexer
      : Quantify extends SpecMemberQuantify
        ? MemberSignature<TKey, TTarget[TKey], Quantify>
        : never
    : never;
