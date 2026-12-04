import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FlexUnitType } from "./flex-unit-type";

describe("type FlexUnitType", () => {
  it('should be `"flex"`', () => {
    expectTypeOf<FlexUnitType>().toEqualTypeOf<"flex">();
  });
});
