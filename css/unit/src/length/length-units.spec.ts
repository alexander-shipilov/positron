import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { AbsoluteLengthUnits } from "../absolute-length/absolute-length-units";
import { RelativeLengths } from "../relative-length/relative-lengths";

import { LengthUnits } from "./length-units";

describe("constant LengthUnits", () => {
  unitSetTests(LengthUnits, [...AbsoluteLengthUnits, ...RelativeLengths]);
});
