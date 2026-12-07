import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { ViewportUnits } from "./viewport-units";

describe("constant ViewportUnits", () => {
  unitSetTests(ViewportUnits, [
    UNIT.Dvb,
    UNIT.Dvh,
    UNIT.Dvi,
    UNIT.Dvmax,
    UNIT.Dvmin,
    UNIT.Dvw,
    UNIT.Lvb,
    UNIT.Lvh,
    UNIT.Lvi,
    UNIT.Lvmax,
    UNIT.Lvmin,
    UNIT.Lvw,
    UNIT.Svb,
    UNIT.Svh,
    UNIT.Svi,
    UNIT.Svmax,
    UNIT.Svmin,
    UNIT.Svw,
    UNIT.Vb,
    UNIT.Vh,
    UNIT.Vi,
    UNIT.Vmax,
    UNIT.Vmin,
    UNIT.Vw,
  ]);
});
