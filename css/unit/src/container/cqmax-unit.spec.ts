import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqmaxUnit } from "./cqmax-unit";

describe("type CqmaxUnit", () => {
  it('should be `"cqmax"`', () => {
    expectTypeOf<CqmaxUnit>().toEqualTypeOf<"cqmax">();
  });
});
