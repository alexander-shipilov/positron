import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathSum } from "./math-sum";
import type { MathSumClass } from "./math-sum-class";

describe("interface MathSumClass", () => {
  it("should construct an instance of `MathSum`", () => {
    expectTypeOf<MathSumClass>().toBeConstructibleWith(2, 3);
    expectTypeOf<InstanceType<MathSumClass>>().toEqualTypeOf<MathSum>();
  });
});
