import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ExUnit } from "./ex-unit";

describe("type ExUnit", () => {
  it('should be `"ex"`', () => {
    expectTypeOf<ExUnit>().toEqualTypeOf<"ex">();
  });
});
