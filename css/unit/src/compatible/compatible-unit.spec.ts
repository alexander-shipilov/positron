import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CompatibleUnit } from "./compatible-unit";

type ExpectedCompatibleUnit =
  | "cm"
  | "deg"
  | "dpcm"
  | "dpi"
  | "dppx"
  | "grad"
  | "hz"
  | "in"
  | "khz"
  | "mm"
  | "ms"
  | "pc"
  | "pt"
  | "px"
  | "q"
  | "rad"
  | "s"
  | "turn"
  | "x";

describe("type CompatibleUnit", () => {
  it("should contain all currently supported CSS compatible units", () => {
    expectTypeOf<CompatibleUnit>().toEqualTypeOf<ExpectedCompatibleUnit>();
  });
});
