import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumericalSign } from "./numerical-sign";
import { NUMERICAL_SIGN } from "./numerical-sign";

describe("constant NUMERICAL_SIGN", () => {
  it("should contain all literals described by `NumericalSign`", () => {
    type Value = (typeof NUMERICAL_SIGN)[keyof typeof NUMERICAL_SIGN];

    expectTypeOf<Value>().toEqualTypeOf<NumericalSign>();
    expect(NUMERICAL_SIGN.Minus).toBe("-");
    expect(NUMERICAL_SIGN.Plus).toBe("+");
  });
});
