import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ResolutionUnit } from "./resolution-unit";

type ExpectedResolutionUnit = "dpcm" | "dpi" | "dppx" | "x";

describe("type ResolutionUnit", () => {
  it("should contain all currently supported CSS <resolution> units", () => {
    expectTypeOf<ResolutionUnit>().toEqualTypeOf<ExpectedResolutionUnit>();
  });
});
