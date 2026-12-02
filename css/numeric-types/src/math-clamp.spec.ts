import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathClamp } from "./math-clamp";
import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

describe("interface MathClamp", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathClamp>().toExtend<MathValue>();
  });

  it("should have readonly `lower`, `value`, and `upper` properties", () => {
    expectTypeOf<MathClamp["lower"]>().toEqualTypeOf<NumericValue>();
    expectTypeOf<MathClamp["value"]>().toEqualTypeOf<NumericValue>();
    expectTypeOf<MathClamp["upper"]>().toEqualTypeOf<NumericValue>();
  });

  it("should be compatible with `CSSMathClamp`", () => {
    expectTypeOf<MathClamp>().toExtend<CSSMathClamp>();
  });
});
