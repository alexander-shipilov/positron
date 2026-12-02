import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { LengthUnit } from "./length-unit";

type ExpectedLengthUnit =
  | "cap"
  | "ch"
  | "cm"
  | "cqb"
  | "cqh"
  | "cqi"
  | "cqmax"
  | "cqmin"
  | "cqw"
  | "dvb"
  | "dvh"
  | "dvi"
  | "dvmax"
  | "dvmin"
  | "dvw"
  | "em"
  | "ex"
  | "ic"
  | "in"
  | "lh"
  | "lvb"
  | "lvh"
  | "lvi"
  | "lvmax"
  | "lvmin"
  | "lvw"
  | "mm"
  | "pc"
  | "pt"
  | "px"
  | "q"
  | "rcap"
  | "rch"
  | "rem"
  | "rex"
  | "ric"
  | "rlh"
  | "svb"
  | "svh"
  | "svi"
  | "svmax"
  | "svmin"
  | "svw"
  | "vb"
  | "vh"
  | "vi"
  | "vmax"
  | "vmin"
  | "vw";

describe("type LengthUnit", () => {
  it("should contain all currently supported CSS <length> units", () => {
    expectTypeOf<LengthUnit>().toEqualTypeOf<ExpectedLengthUnit>();
  });
});
