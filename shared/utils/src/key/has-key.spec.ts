import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import { hasKey } from "./has-key";
import { hasOwnKey } from "./has-own-key";

describe("key presence type-guards", () => {
  const sym = Symbol("sym");

  it(`${hasKey.name} should check own and inherited properties and narrow type`, () => {
    const value: unknown = { a: 1, [sym]: 2 };

    expect(hasKey(value, "a")).toBe(true);
    expect(hasKey(value, sym)).toBe(true);
    expect(hasKey(value, "toString")).toBe(true);
    expect(hasKey(value, "missing")).toBe(false);
    expect(hasKey(null, "a")).toBe(false);
    expect(hasKey(undefined, "a")).toBe(false);

    if (hasKey(value, "a")) {
      expectTypeOf(value).toEqualTypeOf<Record<"a", unknown>>();
    }
  });

  it(`${hasOwnKey.name} should check only own properties`, () => {
    const value: unknown = { a: 1, [sym]: 2 };

    expect(hasOwnKey(value, "a")).toBe(true);
    expect(hasOwnKey(value, sym)).toBe(true);
    expect(hasOwnKey(value, "toString")).toBe(false);
    expect(hasOwnKey(null, "a")).toBe(false);
  });
});
