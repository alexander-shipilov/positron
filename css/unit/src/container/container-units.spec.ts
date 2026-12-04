import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { UNIT } from "../unit";

import { ContainerUnits } from "./container-units";

describe("constant ContainerUnits", () => {
  unitSetTests(ContainerUnits, [
    UNIT.Cqb,
    UNIT.Cqh,
    UNIT.Cqi,
    UNIT.Cqmax,
    UNIT.Cqmin,
    UNIT.Cqw,
  ]);
});
