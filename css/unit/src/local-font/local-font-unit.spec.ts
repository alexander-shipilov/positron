import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LocalFontUnit } from "./local-font-unit";

type ExpectedLocalFontUnit = "cap" | "ch" | "em" | "ex" | "ic" | "lh";

describe("type LocalFontUnit", () => {
  it("should contain all currently supported CSS local <font> units", () => {
    expectTypeOf<LocalFontUnit>().toEqualTypeOf<ExpectedLocalFontUnit>();
  });
});
