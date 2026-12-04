import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RadUnit } from "./rad-unit";

describe("type RadUnit", () => {
  it('should be `"rad"`', () => {
    expectTypeOf<RadUnit>().toEqualTypeOf<"rad">();
  });
});
