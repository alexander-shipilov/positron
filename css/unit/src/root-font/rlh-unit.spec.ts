import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RlhUnit } from "./rlh-unit";

describe("type RlhUnit", () => {
  it('should be `"rlh"`', () => {
    expectTypeOf<RlhUnit>().toEqualTypeOf<"rlh">();
  });
});
