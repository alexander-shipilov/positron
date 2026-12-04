import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LvwUnit } from "./lvw-unit";

describe("type LvwUnit", () => {
  it('should be `"lvw"`', () => {
    expectTypeOf<LvwUnit>().toEqualTypeOf<"lvw">();
  });
});
