import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { RootFontUnits } from "./root-font-units";

describe("constant RootFontUnits", () => {
  unitSetTests(RootFontUnits, [
    UNIT.Rcap,
    UNIT.Rch,
    UNIT.Rem,
    UNIT.Rex,
    UNIT.Ric,
    UNIT.Rlh,
  ]);
});
