import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathProduct } from "./math-product";
import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

describe("interface MathProduct", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathProduct>().toExtend<MathValue>();
  });

  it("should have readonly `values` property", () => {
    expectTypeOf<MathProduct["values"]>().toEqualTypeOf<NumericArray>();
  });

  it("should be compatible with `CSSMathProduct`", () => {
    expectTypeOf<MathProduct>().toExtend<CSSMathProduct>();
  });
});
