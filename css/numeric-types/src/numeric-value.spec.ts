import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumericValue } from "./numeric-value";

describe("interface NumericValue", () => {
  it("should be compatible with DOM `CSSNumericValue`", () => {
    expectTypeOf<NumericValue>().toExtend<CSSNumericValue>();
  });
});
