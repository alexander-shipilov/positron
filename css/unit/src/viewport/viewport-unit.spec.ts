import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ViewportUnit } from "./viewport-unit";

type ExpectedViewportUnit =
  | "dvb"
  | "dvh"
  | "dvi"
  | "dvmax"
  | "dvmin"
  | "dvw"
  | "lvb"
  | "lvh"
  | "lvi"
  | "lvmax"
  | "lvmin"
  | "lvw"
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

describe("type ViewportUnit", () => {
  it("should contain all currently supported CSS <viewport> units", () => {
    expectTypeOf<ViewportUnit>().toEqualTypeOf<ExpectedViewportUnit>();
  });
});
