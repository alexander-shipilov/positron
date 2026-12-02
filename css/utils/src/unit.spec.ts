import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CssUnit } from "./@x/css-types";
import type { UNIT } from "./unit";

describe("const UnitsEnum", () => {
  it("should contain all units described by the `Unit` type", () => {
    type T = typeof UNIT;

    expectTypeOf<T[keyof T]>().toEqualTypeOf<CssUnit>();
  });
});
