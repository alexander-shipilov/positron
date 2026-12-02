import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathSum } from "./math-sum";
import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

describe("interface MathSum", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathSum>().toExtend<MathValue>();
  });

  it("should have readonly `values` property", () => {
    expectTypeOf<MathSum["values"]>().toEqualTypeOf<NumericArray>();
  });

  it("should be compatible with `CSSMathSum`", () => {
    expectTypeOf<MathSum>().toExtend<CSSMathSum>();
  });
});
