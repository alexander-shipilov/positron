import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RemUnit } from "./rem-unit";

describe("type RemUnit", () => {
  it('should be `"rem"`', () => {
    expectTypeOf<RemUnit>().toEqualTypeOf<"rem">();
  });
});
