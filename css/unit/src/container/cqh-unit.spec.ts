import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqhUnit } from "./cqh-unit";

describe("type CqhUnit", () => {
  it('should be `"cqh"`', () => {
    expectTypeOf<CqhUnit>().toEqualTypeOf<"cqh">();
  });
});
