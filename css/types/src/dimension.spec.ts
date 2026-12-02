import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Dimension } from "./dimension";
import type { Unit } from "./unit/unit";

describe("type Dimension<TUnit?>", () => {
  it("should be `[number, Unit]` if `TUnit` is omitted", () => {
    expectTypeOf<Dimension>().toEqualTypeOf<[number, Unit]>();
  });
});
