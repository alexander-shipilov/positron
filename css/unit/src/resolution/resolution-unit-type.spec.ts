import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ResolutionUnitType } from "./resolution-unit-type";

describe("type ResolutionUnitType", () => {
  it('should be `"resolution"`', () => {
    expectTypeOf<ResolutionUnitType>().toEqualTypeOf<"resolution">();
  });
});
