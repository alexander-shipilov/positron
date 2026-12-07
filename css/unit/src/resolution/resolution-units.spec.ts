import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { ResolutionUnits } from "./resolution-units";

describe("constant ResolutionUnits", () => {
  unitSetTests(ResolutionUnits, [UNIT.Dpcm, UNIT.Dpi, UNIT.Dppx, UNIT.X]);
});
