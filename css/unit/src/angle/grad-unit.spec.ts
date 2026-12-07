import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { GradUnit } from "./grad-unit";

describe("type GradUnit", () => {
  it('should be `"grad"`', () => {
    expectTypeOf<GradUnit>().toEqualTypeOf<"grad">();
  });
});
