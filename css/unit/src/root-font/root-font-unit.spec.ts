import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RootFontUnit } from "./root-font-unit";

type ExpectedRootFontUnit = "rcap" | "rch" | "rem" | "rex" | "ric" | "rlh";

describe("type RootFontUnit", () => {
  it("should contain all currently supported CSS root <font> units", () => {
    expectTypeOf<RootFontUnit>().toEqualTypeOf<ExpectedRootFontUnit>();
  });
});
