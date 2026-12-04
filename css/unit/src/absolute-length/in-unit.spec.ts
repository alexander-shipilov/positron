import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { InUnit } from "./in-unit";

describe("type InUnit", () => {
  it('should be `"in"`', () => {
    expectTypeOf<InUnit>().toEqualTypeOf<"in">();
  });
});
