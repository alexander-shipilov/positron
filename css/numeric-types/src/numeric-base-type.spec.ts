import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumericBaseType } from "./numeric-base-type";

describe("type NumericBaseType", () => {
  it('should be \
      | "angle" \
      | "flex" \
      | "frequency" \
      | "length" \
      | "percent" \
      | "resolution" \
      | "time" \
      ', () => {
    expectTypeOf<NumericBaseType>().toEqualTypeOf<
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
