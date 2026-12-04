import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FlexUnit } from "./flex-unit";

type ExpectedFlexUnit = "fr";

describe("type FlexUnit", () => {
  it("should contain all currently supported CSS <flex> units", () => {
    expectTypeOf<FlexUnit>().toEqualTypeOf<ExpectedFlexUnit>();
  });
});
