import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { TurnUnit } from "./turn-unit";

describe("type TurnUnit", () => {
  it('should be `"turn"`', () => {
    expectTypeOf<TurnUnit>().toEqualTypeOf<"turn">();
  });
});
