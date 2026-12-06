import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any } from "../any/any";

import type { IsOptionalKey } from "./is-optional-key";

describe("type MemberQuantify<TTarget, TKey>", () => {
  type K1 = "foo";
  type K2 = "bar";

  type T1 = { [K in K1]: unknown };
  type T2 = { [K in K2]?: never };

  it("should return 'true' if `TTarget` has optional key `TKey`", () => {
    expectTypeOf<IsOptionalKey<{ [K in K1]?: unknown }, K1>>() //
      .toEqualTypeOf<true>();
  });

  it("should return 'false' if `TTarget` has required key `TKey`", () => {
    expectTypeOf<IsOptionalKey<T1, K1>>().toEqualTypeOf<false>();
    expectTypeOf<IsOptionalKey<T1 & T2, K1>>().toEqualTypeOf<false>();
    expectTypeOf<IsOptionalKey<T1 & T2, K1 | K2>>().toEqualTypeOf<false>();
  });

  it("should be `true` if `TTarget` or `TKey` is `never`", () => {
    expectTypeOf<IsOptionalKey<never, PropertyKey>>() //
      .toEqualTypeOf<true>();
    expectTypeOf<IsOptionalKey<T1 & T2, never>>() //
      .toEqualTypeOf<true>();
    expectTypeOf<IsOptionalKey<never, never>>() //
      .toEqualTypeOf<true>();
  });

  it("should be `true` if `TTarget` or `TKey` is `any`", () => {
    expectTypeOf<IsOptionalKey<Any, PropertyKey>>() //
      .toEqualTypeOf<true>();
    expectTypeOf<IsOptionalKey<T1 & T2, Any>>() //
      .toEqualTypeOf<true>();
    expectTypeOf<IsOptionalKey<Any, Any>>() //
      .toEqualTypeOf<true>();
  });
});
