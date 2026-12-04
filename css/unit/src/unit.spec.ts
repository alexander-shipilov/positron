import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Unit, UNIT } from "./unit";

type ExpectedUnit =
  | "cap"
  | "ch"
  | "cm"
  | "cqb"
  | "cqh"
  | "cqi"
  | "cqmax"
  | "cqmin"
  | "cqw"
  | "deg"
  | "dpcm"
  | "dpi"
  | "dppx"
  | "dvb"
  | "dvh"
  | "dvi"
  | "dvmax"
  | "dvmin"
  | "dvw"
  | "em"
  | "ex"
  | "fr"
  | "grad"
  | "hz"
  | "ic"
  | "in"
  | "khz"
  | "lh"
  | "lvb"
  | "lvh"
  | "lvi"
  | "lvmax"
  | "lvmin"
  | "lvw"
  | "mm"
  | "ms"
  | "pc"
  | "pt"
  | "px"
  | "q"
  | "rad"
  | "rcap"
  | "rch"
  | "rem"
  | "rex"
  | "ric"
  | "rlh"
  | "s"
  | "svb"
  | "svh"
  | "svi"
  | "svmax"
  | "svmin"
  | "svw"
  | "turn"
  | "vb"
  | "vh"
  | "vi"
  | "vmax"
  | "vmin"
  | "vw"
  | "x";

describe("type Unit", () => {
  it("should contain all currently supported CSS units", () => {
    expectTypeOf<Unit>().toEqualTypeOf<ExpectedUnit>();
  });
});

describe("constant UNIT", () => {
  it("should contain all units described by the `Unit` type", () => {
    type T = typeof UNIT;

    expectTypeOf<T[keyof T]>().toEqualTypeOf<Unit>();
  });
});
