import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import { pick } from "./pick";

describe(`function ${pick.name}(value, keys)`, () => {
  it("should return an object containing only the specified keys", () => {
    const symKeep = Symbol("keep");
    const symDrop = Symbol("drop");
    const source = { a: 1, b: 2, c: 3, [symDrop]: 5, [symKeep]: 4 };

    const result = pick(source, ["a", "c", symKeep]);

    expect(result).toEqual({ a: 1, c: 3, [symKeep]: 4 });
    expect(result).not.toBe(source);
  });

  it("should support inherited properties", () => {
    const err = new Error("boom");

    expect(pick(err, ["message"])).toEqual({ message: "boom" });
  });

  it("should return `Pick<TValue, TKey>` type", () => {
    const source = { a: 1, b: "two" };

    expectTypeOf(pick(source, ["a"])).toEqualTypeOf<Pick<typeof source, "a">>();
  });
});
