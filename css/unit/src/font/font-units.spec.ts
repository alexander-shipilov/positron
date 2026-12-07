import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";
import { LocalFontUnits } from "../local-font/local-font-units";
import { RootFontUnits } from "../root-font/root-font-units";

import { FontUnits } from "./font-units";

describe("constant FontUnits", () => {
  unitSetTests(FontUnits, [...LocalFontUnits, ...RootFontUnits]);
});
