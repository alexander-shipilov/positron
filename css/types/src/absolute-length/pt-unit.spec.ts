import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { PtUnit } from "./pt-unit";

describe("type PtUnit", () => {
  it('should be `"pt"`', () => {
    expectTypeOf<PtUnit>().toEqualTypeOf<"pt">();
  });
});
