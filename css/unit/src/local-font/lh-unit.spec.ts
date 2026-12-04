import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LhUnit } from "./lh-unit";

describe("type LhUnit", () => {
  it('should be `"lh"`', () => {
    expectTypeOf<LhUnit>().toEqualTypeOf<"lh">();
  });
});
