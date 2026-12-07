import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FrequencyUnit } from "./frequency-unit";

type ExpectedFrequencyUnit = "hz" | "khz";

describe("type FrequencyUnit", () => {
  it("should contain all currently supported CSS <frequency> units", () => {
    expectTypeOf<FrequencyUnit>().toEqualTypeOf<ExpectedFrequencyUnit>();
  });
});
