import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { PercentUnit } from "./percent-unit";

describe("type Percent", () => {
  it('should equal `"percent"`', () => {
    expectTypeOf<PercentUnit>().toEqualTypeOf<"percent">();
  });
});
