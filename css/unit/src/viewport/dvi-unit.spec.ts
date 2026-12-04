import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DviUnit } from "./dvi-unit";

describe("type DviUnit", () => {
  it('should be `"dvi"`', () => {
    expectTypeOf<DviUnit>().toEqualTypeOf<"dvi">();
  });
});
