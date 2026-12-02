import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MmUnit } from "./mm-unit";

describe("type MmUnit", () => {
  it('should be `"mm"`', () => {
    expectTypeOf<MmUnit>().toEqualTypeOf<"mm">();
  });
});
