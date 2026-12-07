import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { CanonicalUnits } from "./canonical-units";

describe("constant CanonicalUnits", () => {
  unitSetTests(CanonicalUnits, [
    UNIT.Deg, //
    UNIT.Dppx,
    UNIT.Hz,
    UNIT.Px,
    UNIT.S,
  ]);
});
