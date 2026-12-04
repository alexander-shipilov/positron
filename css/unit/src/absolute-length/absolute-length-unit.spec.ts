import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { AbsoluteLengthUnit } from "./absolute-length-unit";

type ExpectedAbsoluteLengthUnit = "cm" | "in" | "mm" | "pc" | "pt" | "px" | "q";

describe("type AbsoluteLengthUnit", () => {
  it("should contain all currently supported CSS absolute <length> units", () => {
    expectTypeOf<AbsoluteLengthUnit>().toEqualTypeOf<ExpectedAbsoluteLengthUnit>();
  });
});
