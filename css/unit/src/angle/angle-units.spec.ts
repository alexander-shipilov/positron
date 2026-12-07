import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { AngleUnits } from "./angle-units";

describe("constant AngleUnits", () => {
  unitSetTests(AngleUnits, [
    UNIT.Deg, //
    UNIT.Grad,
    UNIT.Rad,
    UNIT.Turn,
  ]);
});
