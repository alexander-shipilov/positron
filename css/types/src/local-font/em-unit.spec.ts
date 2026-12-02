import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { EmUnit } from "./em-unit";

describe("type EmUnit", () => {
  it('should be `"em"`', () => {
    expectTypeOf<EmUnit>().toEqualTypeOf<"em">();
  });
});
