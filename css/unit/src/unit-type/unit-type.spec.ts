import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { UnitType } from "./unit-type";

type ExpectedUnitType =
  "angle" | "flex" | "frequency" | "length" | "resolution" | "time";

describe("type UnitType", () => {
  it("should contain all currently supported CSS unit categories", () => {
    expectTypeOf<UnitType>().toEqualTypeOf<ExpectedUnitType>();
  });
});
