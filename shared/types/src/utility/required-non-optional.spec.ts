import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { RequiredNonOptional } from "./required-non-optional";

describe("type RequiredNonOptional<TType>", () => {
  it("should make all properties required and exclude `undefined` values", () => {
    type Source = { a?: number; b: string | undefined };

    expectTypeOf<RequiredNonOptional<Source>>().toEqualTypeOf<{
      a: number;
      b: string;
    }>();
  });
});
