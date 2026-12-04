import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SvmaxUnit } from "./svmax-unit";

describe("type SvmaxUnit", () => {
  it('should be `"svmax"`', () => {
    expectTypeOf<SvmaxUnit>().toEqualTypeOf<"svmax">();
  });
});
