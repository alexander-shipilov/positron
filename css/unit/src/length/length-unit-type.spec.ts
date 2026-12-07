import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LengthUnitType } from "./length-unit-type";

describe("type LengthUnitType", () => {
  it('should be `"length"`', () => {
    expectTypeOf<LengthUnitType>().toEqualTypeOf<"length">();
  });
});
