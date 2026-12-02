import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";

import { AbsoluteLengthUnits } from "./absolute-length-units";
import { AngleUnits } from "./angle-units";
import { CompatibleUnits } from "./compatible-units";
import { FrequencyUnits } from "./frequency-units";
import { ResolutionUnits } from "./resolution-units";
import { TimeUnits } from "./time-units";

describe("const CompatibleUnits", () => {
  unitSetTests(CompatibleUnits, [
    ...AbsoluteLengthUnits,
    ...AngleUnits,
    ...FrequencyUnits,
    ...ResolutionUnits,
    ...TimeUnits,
  ]);
});
