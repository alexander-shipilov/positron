import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LvmaxUnit } from "./lvmax-unit";

describe("type LvmaxUnit", () => {
  it('should be `"lvmax"`', () => {
    expectTypeOf<LvmaxUnit>().toEqualTypeOf<"lvmax">();
  });
});
