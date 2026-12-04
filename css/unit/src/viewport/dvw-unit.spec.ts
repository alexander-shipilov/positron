import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { DvwUnit } from "./dvw-unit";

describe("type DvwUnit", () => {
  it('should be `"dvw"`', () => {
    expectTypeOf<DvwUnit>().toEqualTypeOf<"dvw">();
  });
});
