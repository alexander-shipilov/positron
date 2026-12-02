import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CssUnit } from "../@x/css-types";

import type { Unit } from "./unit";

describe("type Unit", () => {
  it('should be `"number" | "percent" | CssUnit`', () => {
    expectTypeOf<Unit>().toEqualTypeOf<"number" | "percent" | CssUnit>();
  });
});
