import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RchUnit } from "./rch-unit";

describe("type RchUnit", () => {
  it('should be `"rch"`', () => {
    expectTypeOf<RchUnit>().toEqualTypeOf<"rch">();
  });
});
