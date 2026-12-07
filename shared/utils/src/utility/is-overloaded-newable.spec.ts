import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { IsOverloadedNewable } from "./is-overloaded-newable";

describe("type IsOverloadedNewable<TNewable>", () => {
  interface OverloadedConstructor {
    new (x: number): { kind: "num" };
    new (x: string): { kind: "str" };
  }

  it("should be `true` if `TNewable` has multiple constructor overload \
      signatures", () => {
    expectTypeOf<
      IsOverloadedNewable<OverloadedConstructor>
    >().toEqualTypeOf<true>();
  });

  it("should be `false` if `TNewable` has a single constructor \
      signature", () => {
    expectTypeOf<
      IsOverloadedNewable<new (x: number) => Date>
    >().toEqualTypeOf<false>();
  });
});
