import { describe, expect, it } from "@jest/globals";

import { isIterator } from "./is-iterator";

describe(`function ${isIterator.name}(value)`, () => {
  it("should return `true` if `value` has a `next` function", () => {
    expect(isIterator([].values())).toBe(true);
    expect(isIterator({ next: () => ({ done: true, value: undefined }) })).toBe(
      true,
    );
    expect(isIterator(Object.create({ next: () => null }))).toBe(true);
  });

  it("should return `false` if `value` has no `next` function", () => {
    expect(isIterator({})).toBe(false);
    expect(isIterator({ next: 1 })).toBe(false);
    expect(isIterator(null)).toBe(false);
    expect(isIterator(undefined)).toBe(false);
  });
});
