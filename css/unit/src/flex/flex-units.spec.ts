import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { FlexUnits } from "./flex-units";

describe("constant FlexUnits", () => {
  unitSetTests(FlexUnits, [UNIT.Fr]);
});
