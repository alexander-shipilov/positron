import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { VmaxUnit } from "./vmax-unit";

describe("type VmaxUnit", () => {
  it('should be `"vmax"`', () => {
    expectTypeOf<VmaxUnit>().toEqualTypeOf<"vmax">();
  });
});
