import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathClamp } from "./math-clamp";
import type { MathClampClass } from "./math-clamp-class";

describe("interface MathClampClass", () => {
  it("should construct an instance of `MathClamp`", () => {
    expectTypeOf<MathClampClass>().toBeConstructibleWith(1, 2, 3);
    expectTypeOf<InstanceType<MathClampClass>>().toEqualTypeOf<MathClamp>();
  });
});
