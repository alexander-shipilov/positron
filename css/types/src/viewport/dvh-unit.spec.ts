import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DvhUnit } from "./dvh-unit";

describe("type DvhUnit", () => {
  it('should be `"dvh"`', () => {
    expectTypeOf<DvhUnit>().toEqualTypeOf<"dvh">();
  });
});
