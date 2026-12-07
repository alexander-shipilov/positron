import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SUnit } from "./s-unit";

describe("type SUnit", () => {
  it('should be `"s"`', () => {
    expectTypeOf<SUnit>().toEqualTypeOf<"s">();
  });
});
