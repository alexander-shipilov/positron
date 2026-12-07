import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { VminUnit } from "./vmin-unit";

describe("type VminUnit", () => {
  it('should be `"vmin"`', () => {
    expectTypeOf<VminUnit>().toEqualTypeOf<"vmin">();
  });
});
