import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SviUnit } from "./svi-unit";

describe("type SviUnit", () => {
  it('should be `"svi"`', () => {
    expectTypeOf<SviUnit>().toEqualTypeOf<"svi">();
  });
});
