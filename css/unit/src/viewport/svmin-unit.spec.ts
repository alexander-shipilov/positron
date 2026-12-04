import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SvminUnit } from "./svmin-unit";

describe("type SvminUnit", () => {
  it('should be `"svmin"`', () => {
    expectTypeOf<SvminUnit>().toEqualTypeOf<"svmin">();
  });
});
