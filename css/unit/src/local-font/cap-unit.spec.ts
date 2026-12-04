import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CapUnit } from "./cap-unit";

describe("type CapUnit", () => {
  it('should be `"cap"`', () => {
    expectTypeOf<CapUnit>().toEqualTypeOf<"cap">();
  });
});
