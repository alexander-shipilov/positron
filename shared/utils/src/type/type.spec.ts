import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Type } from "./type";

describe("type Type", () => {
  it('should be \
      | `"bigint"` \
      | `"boolean"` \
      | `"function"` \
      | `"null"` \
      | `"number"` \
      | `"object"` \
      | `"string"` \
      | `"symbol"` \
      | `"undefined"` \
      ', () => {
    expectTypeOf<Type>().toEqualTypeOf<
      | "bigint" //
      | "boolean"
      | "function"
      | "null"
      | "number"
      | "object"
      | "string"
      | "symbol"
      | "undefined"
    >();
  });
});
