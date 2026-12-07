import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqminUnit } from "./cqmin-unit";

describe("type CqminUnit", () => {
  it('should be `"cqmin"`', () => {
    expectTypeOf<CqminUnit>().toEqualTypeOf<"cqmin">();
  });
});
