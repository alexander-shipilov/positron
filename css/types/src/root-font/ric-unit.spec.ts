import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RicUnit } from "./ric-unit";

describe("type RicUnit", () => {
  it('should be `"ric"`', () => {
    expectTypeOf<RicUnit>().toEqualTypeOf<"ric">();
  });
});
