import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CanonicalUnit } from "./canonical-unit";

type ExpectedCanonicalUnit = "deg" | "dppx" | "hz" | "px" | "s";

describe("type CanonicalUnit", () => {
  it("should contain all currently supported CSS canonical units", () => {
    expectTypeOf<CanonicalUnit>().toEqualTypeOf<ExpectedCanonicalUnit>();
  });
});
