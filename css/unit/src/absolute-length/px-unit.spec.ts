import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { PxUnit } from "./px-unit";

describe("type PxUnit", () => {
  it('should be `"px"`', () => {
    expectTypeOf<PxUnit>().toEqualTypeOf<"px">();
  });
});
