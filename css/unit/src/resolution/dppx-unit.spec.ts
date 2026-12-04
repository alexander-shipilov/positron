import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DppxUnit } from "./dppx-unit";

describe("type DppxUnit", () => {
  it('should be `"dppx"`', () => {
    expectTypeOf<DppxUnit>().toEqualTypeOf<"dppx">();
  });
});
