import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathProduct } from "./math-product";
import type { MathProductClass } from "./math-product-class";

describe("interface MathProductClass", () => {
  it("should construct an instance of `MathProduct`", () => {
    expectTypeOf<MathProductClass>().toBeConstructibleWith(2, 3);
    expectTypeOf<InstanceType<MathProductClass>>().toEqualTypeOf<MathProduct>();
  });
});
