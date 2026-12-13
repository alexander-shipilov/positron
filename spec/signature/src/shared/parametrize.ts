import type { IsAnyLike } from "@positron/utils";

import type {
  SpecParam,
  SpecQuantifyOne,
  SpecQuantifyZeroMore,
  SpecQuantifyZeroOne,
} from "../@x/spec-model";

export type Parametrize<TArray extends readonly unknown[]> =
  IsAnyLike<TArray> extends true
    ? TArray
    : TArray extends readonly []
      ? []
      : number extends TArray["length"]
        ? [SpecParam<SpecQuantifyZeroMore>]
        : TArray extends readonly [infer First, ...infer Tail]
          ? [
              undefined extends First
                ? SpecParam<SpecQuantifyZeroOne>
                : SpecParam<SpecQuantifyOne>,
              ...Parametrize<Tail>,
            ]
          : TArray extends readonly [...infer Head, infer Last]
            ? [
                ...Parametrize<Head>,
                undefined extends Last
                  ? SpecParam<SpecQuantifyZeroOne>
                  : SpecParam<SpecQuantifyOne>,
              ]
            : TArray extends readonly [unknown?, ...infer Tail]
              ? [SpecParam<SpecQuantifyZeroOne>, ...Parametrize<Tail>]
              : [];
