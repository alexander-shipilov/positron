import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { LocalFontUnits } from "./local-font-units";

describe("constant LocalFontUnits", () => {
  unitSetTests(LocalFontUnits, [
    UNIT.Cap,
    UNIT.Ch,
    UNIT.Em,
    UNIT.Ex,
    UNIT.Ic,
    UNIT.Lh,
  ]);
});
