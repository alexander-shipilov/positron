import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathOperator } from "./math-operator";

describe("enum MathOperator", () => {
  it("should contain all CSS Typed OM math operators", () => {
    expectTypeOf<MathOperator>().toEqualTypeOf<
      "clamp" | "invert" | "max" | "min" | "negate" | "product" | "sum"
    >();
  });
});
