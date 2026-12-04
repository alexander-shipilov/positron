import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqwUnit } from "./cqw-unit";

describe("type CqwUnit", () => {
  it('should be `"cqw"`', () => {
    expectTypeOf<CqwUnit>().toEqualTypeOf<"cqw">();
  });
});
