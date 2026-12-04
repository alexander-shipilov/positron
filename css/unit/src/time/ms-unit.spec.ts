import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { MsUnit } from "./ms-unit";

describe("type MsUnit", () => {
  it('should be `"ms"`', () => {
    expectTypeOf<MsUnit>().toEqualTypeOf<"ms">();
  });
});
