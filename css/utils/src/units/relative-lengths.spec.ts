import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";

import { ContainerUnits } from "./container-units";
import { FontUnits } from "./font-units";
import { RelativeLengths } from "./relative-lengths";
import { ViewportUnits } from "./viewport-units";

describe("const RelativeLengthUnits", () => {
  unitSetTests(RelativeLengths, [
    ...ContainerUnits,
    ...FontUnits,
    ...ViewportUnits,
  ]);
});
