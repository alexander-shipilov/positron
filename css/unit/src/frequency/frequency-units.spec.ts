import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { FrequencyUnits } from "./frequency-units";

describe("constant FrequencyUnits", () => {
  unitSetTests(FrequencyUnits, [UNIT.Hz, UNIT.Khz]);
});
