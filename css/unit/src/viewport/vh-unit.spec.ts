import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { VhUnit } from "./vh-unit";

describe("type VhUnit", () => {
  it('should be `"vh"`', () => {
    expectTypeOf<VhUnit>().toEqualTypeOf<"vh">();
  });
});
