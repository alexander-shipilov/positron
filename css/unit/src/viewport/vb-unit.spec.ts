import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { VbUnit } from "./vb-unit";

describe("type VbUnit", () => {
  it('should be `"vb"`', () => {
    expectTypeOf<VbUnit>().toEqualTypeOf<"vb">();
  });
});
