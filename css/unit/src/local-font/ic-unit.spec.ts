import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { IcUnit } from "./ic-unit";

describe("type IcUnit", () => {
  it('should be `"ic"`', () => {
    expectTypeOf<IcUnit>().toEqualTypeOf<"ic">();
  });
});
