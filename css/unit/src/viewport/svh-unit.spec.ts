import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SvhUnit } from "./svh-unit";

describe("type SvhUnit", () => {
  it('should be `"svh"`', () => {
    expectTypeOf<SvhUnit>().toEqualTypeOf<"svh">();
  });
});
