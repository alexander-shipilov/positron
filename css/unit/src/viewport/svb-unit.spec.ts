import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SvbUnit } from "./svb-unit";

describe("type SvbUnit", () => {
  it('should be `"svb"`', () => {
    expectTypeOf<SvbUnit>().toEqualTypeOf<"svb">();
  });
});
