import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RcapUnit } from "./rcap-unit";

describe("type RcapUnit", () => {
  it('should be `"rcap"`', () => {
    expectTypeOf<RcapUnit>().toEqualTypeOf<"rcap">();
  });
});
