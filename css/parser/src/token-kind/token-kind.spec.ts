import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { TokenKind } from "./token-kind";
import { TOKEN_KIND } from "./token-kind";

describe("constant TOKEN_KIND", () => {
  it("should contain all literals described by `TokenKind`", () => {
    type Value = (typeof TOKEN_KIND)[keyof typeof TOKEN_KIND];

    expectTypeOf<Value>().toEqualTypeOf<TokenKind>();
    expect(Object.keys(TOKEN_KIND)).toHaveLength(25);
  });
});
