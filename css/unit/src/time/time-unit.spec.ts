import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { TimeUnit } from "./time-unit";

type ExpectedTimeUnit = "ms" | "s";

describe("type TimeUnit", () => {
  it("should contain all currently supported CSS <time> units", () => {
    expectTypeOf<TimeUnit>().toEqualTypeOf<ExpectedTimeUnit>();
  });
});
