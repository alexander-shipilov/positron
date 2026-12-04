import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DvmaxUnit } from "./dvmax-unit";

describe("type DvmaxUnit", () => {
  it('should be `"dvmax"`', () => {
    expectTypeOf<DvmaxUnit>().toEqualTypeOf<"dvmax">();
  });
});
