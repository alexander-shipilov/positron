import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqiUnit } from "./cqi-unit";

describe("type CqiUnit", () => {
  it('should be `"cqi"`', () => {
    expectTypeOf<CqiUnit>().toEqualTypeOf<"cqi">();
  });
});
