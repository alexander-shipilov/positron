import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { IsOverloadedCallable } from "./is-overloaded-callable";

describe("type IsOverloadedCallable<TCallable>", () => {
  interface Overloaded {
    (x: number): string;
    (x: string): boolean;
  }

  it("should be `true` if `TCallable` has multiple overload signatures", () => {
    expectTypeOf<IsOverloadedCallable<Overloaded>>().toEqualTypeOf<true>();
  });

  it("should be `false` if `TCallable` has a single signature", () => {
    expectTypeOf<
      IsOverloadedCallable<(x: number) => string>
    >().toEqualTypeOf<false>();
  });
});
