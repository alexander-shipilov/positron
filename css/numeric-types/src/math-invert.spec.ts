import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathInvert } from "./math-invert";
import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

describe("interface MathInvert", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathInvert>().toExtend<MathValue>();
  });

  it("should have readonly `value` property", () => {
    expectTypeOf<MathInvert["value"]>().toEqualTypeOf<NumericValue>();
  });

  it("should be compatible with `CSSMathInvert`", () => {
    expectTypeOf<MathInvert>().toExtend<CSSMathInvert>();
  });
});
