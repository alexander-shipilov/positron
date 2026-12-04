import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { AngleUnit } from "./angle-unit";

type ExpectedAngleUnit = "deg" | "grad" | "rad" | "turn";

describe("type AngleUnit", () => {
  it("should contain all currently supported CSS <angle> units", () => {
    expectTypeOf<AngleUnit>().toEqualTypeOf<ExpectedAngleUnit>();
  });
});
