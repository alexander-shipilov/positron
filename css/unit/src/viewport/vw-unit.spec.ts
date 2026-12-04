import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { VwUnit } from "./vw-unit";

describe("type VwUnit", () => {
  it('should be `"vw"`', () => {
    expectTypeOf<VwUnit>().toEqualTypeOf<"vw">();
  });
});
