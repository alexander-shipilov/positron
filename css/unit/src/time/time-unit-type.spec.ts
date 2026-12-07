import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { TimeUnitType } from "./time-unit-type";

describe("type TimeUnitType", () => {
  it('should be `"time"`', () => {
    expectTypeOf<TimeUnitType>().toEqualTypeOf<"time">();
  });
});
