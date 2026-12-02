import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LviUnit } from "./lvi-unit";

describe("type LviUnit", () => {
  it('should be `"lvi"`', () => {
    expectTypeOf<LviUnit>().toEqualTypeOf<"lvi">();
  });
});
