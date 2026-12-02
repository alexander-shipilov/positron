import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { SvwUnit } from "./svw-unit";

describe("type SvwUnit", () => {
  it('should be `"svw"`', () => {
    expectTypeOf<SvwUnit>().toEqualTypeOf<"svw">();
  });
});
