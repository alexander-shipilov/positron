import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { AbsoluteLengthUnits } from "./absolute-length-units";

describe("constant AbsoluteLengthUnits", () => {
  unitSetTests(AbsoluteLengthUnits, [
    UNIT.Cm,
    UNIT.In,
    UNIT.Mm,
    UNIT.Pc,
    UNIT.Pt,
    UNIT.Px,
    UNIT.Q,
  ]);
});
