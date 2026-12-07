import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DpiUnit } from "./dpi-unit";

describe("type DpiUnit", () => {
  it('should be `"dpi"`', () => {
    expectTypeOf<DpiUnit>().toEqualTypeOf<"dpi">();
  });
});
