import { describe, expect, it } from "@jest/globals";

import { isIterableIterator } from "./is-iterable-iterator";

describe(`function ${isIterableIterator.name}(value)`, () => {
  it("should return `true` for built-in iterable iterators and generators", () => {
    function* gen() {
      yield 1;
    }

    expect(isIterableIterator([].values())).toBe(true);
    expect(isIterableIterator(new Map().entries())).toBe(true);
    expect(isIterableIterator(new Set().values())).toBe(true);
    expect(isIterableIterator(gen())).toBe(true);
  });

  it("should return `false` if `value` is only iterable or only an iterator", () => {
    expect(isIterableIterator([])).toBe(false);
    expect(
      isIterableIterator({ next: () => ({ done: true, value: undefined }) }),
    ).toBe(false);
    expect(isIterableIterator(null)).toBe(false);
  });
});
