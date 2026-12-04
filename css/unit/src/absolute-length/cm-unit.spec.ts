import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CmUnit } from "./cm-unit";

describe("type CmUnit", () => {
  it('should be `"cm"`', () => {
    expectTypeOf<CmUnit>().toEqualTypeOf<"cm">();
  });
});
