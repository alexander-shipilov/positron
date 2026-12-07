import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { PcUnit } from "./pc-unit";

describe("type PcUnit", () => {
  it('should be `"pc"`', () => {
    expectTypeOf<PcUnit>().toEqualTypeOf<"pc">();
  });
});
