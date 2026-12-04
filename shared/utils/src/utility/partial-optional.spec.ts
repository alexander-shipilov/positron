import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { PartialOptional } from "./partial-optional";

describe("type PartialOptional<TType>", () => {
  it("should make all properties optional and allow `undefined` values", () => {
    type Source = { a: number; b: string };

    expectTypeOf<PartialOptional<Source>>().toEqualTypeOf<{
      a?: number | undefined;
      b?: string | undefined;
    }>();
  });
});
