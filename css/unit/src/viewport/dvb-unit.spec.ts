import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DvbUnit } from "./dvb-unit";

describe("type DvbUnit", () => {
  it('should be `"dvb"`', () => {
    expectTypeOf<DvbUnit>().toEqualTypeOf<"dvb">();
  });
});
