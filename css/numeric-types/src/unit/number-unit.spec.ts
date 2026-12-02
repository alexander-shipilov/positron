import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { NumberUnit } from "./number-unit";

describe("type NumberUnit", () => {
  it("should equal `'number'`", () => {
    expectTypeOf<NumberUnit>().toEqualTypeOf<"number">();
  });
});
