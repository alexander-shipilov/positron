import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DvminUnit } from "./dvmin-unit";

describe("type DvminUnit", () => {
  it('should be `"dvmin"`', () => {
    expectTypeOf<DvminUnit>().toEqualTypeOf<"dvmin">();
  });
});
