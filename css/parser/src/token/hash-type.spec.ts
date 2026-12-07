import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { HashType } from "./hash-type";
import { HASH_TYPE } from "./hash-type";

describe("constant HASH_TYPE", () => {
  it("should contain all literals described by `HashType`", () => {
    type Value = (typeof HASH_TYPE)[keyof typeof HASH_TYPE];

    expectTypeOf<Value>().toEqualTypeOf<HashType>();
    expect(HASH_TYPE.Id).toBe("id");
    expect(HASH_TYPE.Unrestricted).toBe("unrestricted");
  });
});
