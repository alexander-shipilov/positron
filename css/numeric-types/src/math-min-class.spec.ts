import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathMin } from "./math-min";
import type { MathMinClass } from "./math-min-class";

describe("interface MathMinClass", () => {
  it("should construct an instance of `MathMin`", () => {
    expectTypeOf<MathMinClass>().toBeConstructibleWith(1, 1);
    expectTypeOf<InstanceType<MathMinClass>>().toEqualTypeOf<MathMin>();
  });
});
