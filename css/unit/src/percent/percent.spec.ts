import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Percent } from "./percent";

describe("type Percent", () => {
  it('should be `"%"`', () => {
    expectTypeOf<Percent>().toEqualTypeOf<"%">();
  });
});
