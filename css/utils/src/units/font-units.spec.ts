import { describe } from "@jest/globals";

import { unitSetTests } from "../__tests__/unit-set-tests";

import { FontUnits } from "./font-units";
import { LocalFontUnits } from "./local-font-units";
import { RootFontUnits } from "./root-font-units";

describe("const FontUnits", () => {
  unitSetTests(FontUnits, [...LocalFontUnits, ...RootFontUnits]);
});
