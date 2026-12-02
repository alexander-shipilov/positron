import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathMax } from "./math-max";
import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

describe("interface MathMax", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathMax>().toExtend<MathValue>();
  });

  it("should have readonly `values` property", () => {
    expectTypeOf<MathMax["values"]>().toEqualTypeOf<NumericArray>();
  });

  it("should be compatible with `CSSMathMax`", () => {
    expectTypeOf<MathMax>().toExtend<CSSMathMax>();
  });
});
