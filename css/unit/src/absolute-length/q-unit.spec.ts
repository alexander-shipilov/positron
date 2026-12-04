import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { QUnit } from "./q-unit";

describe("type QUnit", () => {
  it('should be `"q"`', () => {
    expectTypeOf<QUnit>().toEqualTypeOf<"q">();
  });
});
