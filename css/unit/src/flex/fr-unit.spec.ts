import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { FrUnit } from "./fr-unit";

describe("type FrUnit", () => {
  it('should be `"fr"`', () => {
    expectTypeOf<FrUnit>().toEqualTypeOf<"fr">();
  });
});
