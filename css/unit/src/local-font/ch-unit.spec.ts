import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ChUnit } from "./ch-unit";

describe("type ChUnit", () => {
  it('should be `"ch"`', () => {
    expectTypeOf<ChUnit>().toEqualTypeOf<"ch">();
  });
});
