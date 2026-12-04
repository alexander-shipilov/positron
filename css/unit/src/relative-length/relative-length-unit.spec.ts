import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RelativeLengthUnit } from "./relative-length-unit";

type ExpectedRelativeLengthUnit =
  | "cap"
  | "ch"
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
  | "lh"
  | "lvb"
  | "lvh"
  | "lvi"
  | "lvmax"
  | "lvmin"
  | "lvw"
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

describe("type RelativeLengthUnit", () => {
  it("should contain all currently supported CSS relative <length> units", () => {
    expectTypeOf<RelativeLengthUnit>().toEqualTypeOf<ExpectedRelativeLengthUnit>();
  });
});
