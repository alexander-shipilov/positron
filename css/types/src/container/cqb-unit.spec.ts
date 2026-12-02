import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CqbUnit } from "./cqb-unit";

describe("type CqbUnit", () => {
  it('should be `"cqb"`', () => {
    expectTypeOf<CqbUnit>().toEqualTypeOf<"cqb">();
  });
});
