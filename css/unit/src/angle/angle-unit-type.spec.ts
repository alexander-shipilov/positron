import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { AngleUnitType } from "./angle-unit-type";

describe("type AngleUnitType", () => {
  it('should be `"angle"`', () => {
    expectTypeOf<AngleUnitType>().toEqualTypeOf<"angle">();
  });
});
