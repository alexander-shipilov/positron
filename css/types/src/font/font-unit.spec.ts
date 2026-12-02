import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FontUnit } from "./font-unit";

type ExpectedFontUnit =
  | "cap"
  | "ch"
  | "em"
  | "ex"
  | "ic"
  | "lh"
  | "rcap"
  | "rch"
  | "rem"
  | "rex"
  | "ric"
  | "rlh";

describe("type FontUnit", () => {
  it("should contain all currently supported CSS <font> units", () => {
    expectTypeOf<FontUnit>().toEqualTypeOf<ExpectedFontUnit>();
  });
});
