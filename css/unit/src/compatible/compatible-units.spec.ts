import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { AbsoluteLengthUnits } from "../absolute-length/absolute-length-units";
import { AngleUnits } from "../angle/angle-units";
import { FrequencyUnits } from "../frequency/frequency-units";
import { ResolutionUnits } from "../resolution/resolution-units";
import { TimeUnits } from "../time/time-units";

import { CompatibleUnits } from "./compatible-units";

describe("constant CompatibleUnits", () => {
  unitSetTests(CompatibleUnits, [
    ...AbsoluteLengthUnits,
    ...AngleUnits,
    ...FrequencyUnits,
    ...ResolutionUnits,
    ...TimeUnits,
  ]);
});
