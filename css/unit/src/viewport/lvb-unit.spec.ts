import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LvbUnit } from "./lvb-unit";

describe("type LvbUnit", () => {
  it('should be `"lvb"`', () => {
    expectTypeOf<LvbUnit>().toEqualTypeOf<"lvb">();
  });
});
