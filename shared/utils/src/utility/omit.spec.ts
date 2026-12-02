import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import { omit } from "./omit";

describe(`function ${omit.name}(value, keys)`, () => {
  it("should return a shallow copy excluding specified own keys", () => {
    const symKeep = Symbol("keep");
    const symDrop = Symbol("drop");
    const source = { a: 1, b: 2, c: 3, [symDrop]: 5, [symKeep]: 4 };

    const result = omit(source, ["b", symDrop]);

    expect(result).toEqual({ a: 1, c: 3, [symKeep]: 4 });
    expect(result).not.toBe(source);
    expect(source).toEqual({ a: 1, b: 2, c: 3, [symDrop]: 5, [symKeep]: 4 });
  });

  it("should ignore inherited properties", () => {
    const proto = { inherited: 1 };
    const source = Object.assign(
      Object.create(proto) as { a: number; inherited: number },
      {
        a: 1,
      },
    );

    expect(omit(source, ["inherited"])).toEqual({ a: 1 });
  });

  it("should return `Omit<TValue, TKey>` type", () => {
    const source = { a: 1, b: "two" };

    expectTypeOf(omit(source, ["b"])).toEqualTypeOf<Omit<typeof source, "b">>();
  });
});
