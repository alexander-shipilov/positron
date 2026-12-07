import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { KhzUnit } from "./khz-unit";

describe("type KhzUnit", () => {
  it('should be `"khz"`', () => {
    expectTypeOf<KhzUnit>().toEqualTypeOf<"khz">();
  });
});
