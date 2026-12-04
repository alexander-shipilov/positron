import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DpcmUnit } from "./dpcm-unit";

describe("type DpcmUnit", () => {
  it('should be `"dpcm"`', () => {
    expectTypeOf<DpcmUnit>().toEqualTypeOf<"dpcm">();
  });
});
