import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { XUnit } from "./x-unit";

describe("type XUnit", () => {
  it('should be `"x"`', () => {
    expectTypeOf<XUnit>().toEqualTypeOf<"x">();
  });
});
