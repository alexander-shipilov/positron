import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ViUnit } from "./vi-unit";

describe("type ViUnit", () => {
  it('should be `"vi"`', () => {
    expectTypeOf<ViUnit>().toEqualTypeOf<"vi">();
  });
});
