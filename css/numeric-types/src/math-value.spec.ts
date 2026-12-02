import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathOperator } from "./math-operator";
import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

describe("interface MathValue", () => {
  it("should extend `NumericValue`", () => {
    expectTypeOf<MathValue>().toExtend<NumericValue>();
  });

  it("should have readonly `operator` property", () => {
    expectTypeOf<MathValue["operator"]>().toEqualTypeOf<MathOperator>();
  });

  it("should be compatible with `CSSMathValue`", () => {
    expectTypeOf<MathValue>().toExtend<CSSMathValue>();
  });
});
