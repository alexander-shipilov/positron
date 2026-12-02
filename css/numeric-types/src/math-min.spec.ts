import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathMin } from "./math-min";
import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

describe("interface MathMin", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathMin>().toExtend<MathValue>();
  });

  it("should have readonly `values` property", () => {
    expectTypeOf<MathMin["values"]>().toEqualTypeOf<NumericArray>();
  });

  it("should be compatible with `CSSMathMin`", () => {
    expectTypeOf<MathMin>().toExtend<CSSMathMin>();
  });
});
