import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumericValue } from "./numeric-value";
import type { UnitValue } from "./unit-value";

describe("interface CssUnitValue", () => {
  it("should extend `CssNumericValue`", () => {
    expectTypeOf<UnitValue>().toExtend<NumericValue>();
  });

  it("should have `value` and readonly `unit` properties", () => {
    expectTypeOf<UnitValue["value"]>().toEqualTypeOf<number>();
    expectTypeOf<UnitValue["unit"]>().toEqualTypeOf<string>();
    expectTypeOf<Readonly<UnitValue>>().toExtend<UnitValue>();
  });

  it("should be compatible with `CSSUnitValue`", () => {
    expectTypeOf<UnitValue>().toExtend<CSSUnitValue>();
  });
});
