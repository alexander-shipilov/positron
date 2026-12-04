import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DegUnit } from "./deg-unit";

describe("type DegUnit", () => {
  it('should be `"deg"`', () => {
    expectTypeOf<DegUnit>().toEqualTypeOf<"deg">();
  });
});
