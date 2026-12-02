import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { TimeUnits } from "./time-units";

describe("const TimeUnits", () => {
  unitSetTests(TimeUnits, [UNIT.Ms, UNIT.S]);
});
