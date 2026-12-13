import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Any } from "@positron/utils";

import type {
  SpecNever,
  SpecQuantifyOne,
  SpecQuantifyZeroMore,
  SpecQuantifyZeroOne,
} from "../@x/spec-model";

import type { PropertyQuantify } from "./property-quantify";

describe("type PropertyQuantify<TTarget, TKey>", () => {
  type K1 = "foo";
  type K2 = "bar";

  type T1 = { [K in K1]: unknown };
  type T2 = { [K in K2]?: never };

  it("should return `'0..1'` if `TTarget` has optional key `TKey`", () => {
    expectTypeOf<PropertyQuantify<{ [K in K1]?: unknown }, K1>>() //
      .toEqualTypeOf<SpecQuantifyZeroOne>();
  });

  it("should return `'1'` if `TTarget` has required key `TKey`", () => {
    expectTypeOf<PropertyQuantify<T1, K1>>() //
      .toEqualTypeOf<SpecQuantifyOne>();
    expectTypeOf<PropertyQuantify<T1 & T2, K1>>() //
      .toEqualTypeOf<SpecQuantifyOne>();
    expectTypeOf<PropertyQuantify<T1 & T2, K1 | K2>>() //
      .toEqualTypeOf<SpecQuantifyOne>();
  });

  it("should be `'0'` if `TTarget` or `TKey` is `never`", () => {
    expectTypeOf<PropertyQuantify<never, PropertyKey>>() //
      .toEqualTypeOf<SpecNever>();
    expectTypeOf<PropertyQuantify<T1 & T2, never>>() //
      .toEqualTypeOf<SpecNever>();
    expectTypeOf<PropertyQuantify<never, never>>() //
      .toEqualTypeOf<SpecNever>();
  });

  it("should be `'0..*'` if `TTarget` is `any`", () => {
    expectTypeOf<PropertyQuantify<Any, PropertyKey>>() //
      .toEqualTypeOf<SpecQuantifyZeroMore>();
  });
});
