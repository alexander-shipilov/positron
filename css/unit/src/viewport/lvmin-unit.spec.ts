import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LvminUnit } from "./lvmin-unit";

describe("type LvminUnit", () => {
  it('should be `"lvmin"`', () => {
    expectTypeOf<LvminUnit>().toEqualTypeOf<"lvmin">();
  });
});
