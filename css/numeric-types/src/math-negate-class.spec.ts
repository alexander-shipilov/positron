import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathNegate } from "./math-negate";
import type { MathNegateClass } from "./math-negate-class";

describe("interface MathNegateClass", () => {
  it("should construct an instance of `MathNegate`", () => {
    expectTypeOf<MathNegateClass>().toBeConstructibleWith(1);
    expectTypeOf<InstanceType<MathNegateClass>>().toEqualTypeOf<MathNegate>();
  });
});
