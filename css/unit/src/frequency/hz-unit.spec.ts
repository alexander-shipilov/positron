import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { HzUnit } from "./hz-unit";

describe("type HzUnit", () => {
  it('should be `"hz"`', () => {
    expectTypeOf<HzUnit>().toEqualTypeOf<"hz">();
  });
});
