import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RexUnit } from "./rex-unit";

describe("type RexUnit", () => {
  it('should be `"rex"`', () => {
    expectTypeOf<RexUnit>().toEqualTypeOf<"rex">();
  });
});
