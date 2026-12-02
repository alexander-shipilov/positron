import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";

import { AbsoluteLengthUnits } from "./absolute-length-units";
import { LengthUnits } from "./length-units";
import { RelativeLengths } from "./relative-lengths";

describe("const LengthUnits", () => {
  unitSetTests(LengthUnits, [...AbsoluteLengthUnits, ...RelativeLengths]);
});
