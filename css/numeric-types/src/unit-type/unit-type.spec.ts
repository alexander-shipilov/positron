import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { UnitType } from "./unit-type";

describe("type UnitType", () => {
  it('should be \
      | "angle" \
      | "flex" \
      | "frequency" \
      | "length" \
      | "percent" \
      | "resolution" \
      | "time" \
      ', () => {
    expectTypeOf<UnitType>().toEqualTypeOf<
      | "angle"
      | "flex"
      | "frequency"
      | "length"
      | "percent"
      | "resolution"
      | "time"
    >();
  });
});
