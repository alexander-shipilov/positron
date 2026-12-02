import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MathMax } from "./math-max";
import type { MathMaxClass } from "./math-max-class";

describe("interface MathMaxClass", () => {
  it("should construct an instance of `MathMax`", () => {
    expectTypeOf<MathMaxClass>().toBeConstructibleWith(1, 2);
    expectTypeOf<InstanceType<MathMaxClass>>().toEqualTypeOf<MathMax>();
  });
});
