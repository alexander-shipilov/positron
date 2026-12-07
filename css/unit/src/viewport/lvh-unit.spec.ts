import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LvhUnit } from "./lvh-unit";

describe("type LvhUnit", () => {
  it('should be `"lvh"`', () => {
    expectTypeOf<LvhUnit>().toEqualTypeOf<"lvh">();
  });
});
