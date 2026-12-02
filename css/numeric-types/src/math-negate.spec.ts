import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathNegate } from "./math-negate";
import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

describe("interface MathNegate", () => {
  it("should extend `MathValue`", () => {
    expectTypeOf<MathNegate>().toExtend<MathValue>();
  });

  it("should have readonly `value` property", () => {
    expectTypeOf<MathNegate["value"]>().toEqualTypeOf<NumericValue>();
  });

  it("should be compatible with `CSSMathNegate`", () => {
    expectTypeOf<MathNegate>().toExtend<CSSMathNegate>();
  });
});
