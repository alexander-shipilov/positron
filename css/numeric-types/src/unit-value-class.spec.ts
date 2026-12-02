import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { UnitValue } from "./unit-value";
import type { UnitValueClass } from "./unit-value-class";

describe("interface UnitValueClass", () => {
  it("should construct an instance of `UnitValue`", () => {
    expectTypeOf<UnitValueClass>().toBeConstructibleWith(10, "px");
    expectTypeOf<InstanceType<UnitValueClass>>().toEqualTypeOf<UnitValue>();
  });
});
