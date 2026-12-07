import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { ContainerUnits } from "../container/container-units";
import { FontUnits } from "../font/font-units";
import { ViewportUnits } from "../viewport/viewport-units";

import { RelativeLengths } from "./relative-lengths";

describe("constant RelativeLengths", () => {
  unitSetTests(RelativeLengths, [
    ...ContainerUnits,
    ...FontUnits,
    ...ViewportUnits,
  ]);
});
