import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FrequencyUnitType } from "./frequency-unit-type";

describe("type FrequencyUnitType", () => {
  it('should be `"frequency"`', () => {
    expectTypeOf<FrequencyUnitType>().toEqualTypeOf<"frequency">();
  });
});
