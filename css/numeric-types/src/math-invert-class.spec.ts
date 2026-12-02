import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathInvert } from "./math-invert";
import type { MathInvertClass } from "./math-invert-class";

describe("interface MathInvertClass", () => {
  it("should construct an instance of `MathInvert`", () => {
    expectTypeOf<MathInvertClass>().toBeConstructibleWith(2);
    expectTypeOf<InstanceType<MathInvertClass>>().toEqualTypeOf<MathInvert>();
  });
});
