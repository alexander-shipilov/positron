import { describe, expect, it } from "@jest/globals";

import { exponential } from "../growth/exponential";
import { growth } from "../growth/growth";
import { linear } from "../growth/linear";

import type { ResizableIndexedOptions } from "./resizable-indexed-options";
import { ResizableIndexed } from "./resizable-indexed";

class ArrayResizableIndexed<TValue> extends ResizableIndexed<TValue, TValue[]> {
  public constructor(options: ResizableIndexedOptions) {
    super((size) => new Array<TValue>(size), options);
  }

  public expand(): number {
    return this.grow().length;
  }

  public validateIndex(index: number, size: number): number {
    return this.assertIndex(index, size);
  }

  protected override reallocate(indexed: TValue[], nextSize: number): TValue[] {
    indexed.length = nextSize;

    return indexed;
  }
}

describe(`class ${ResizableIndexed.name}<TValue, TIndexed>`, () => {
  it("should expand storage up to `maxSize` and forbid non-increasing \
      growth", () => {
    const growing = new ArrayResizableIndexed<number>({
      growthStrategy: growth(exponential(2)),
      maxSize: 5,
      size: 2,
    });

    expect(growing.maxSize).toBe(5);
    expect(growing.expand()).toBe(4);
    expect(growing.expand()).toBe(5);
    expect(() => growing.expand()).toThrow(RangeError);

    const fixed = new ArrayResizableIndexed<number>({
      growthStrategy: growth(linear(0)),
      size: 2,
    });

    expect(() => fixed.expand()).toThrow(RangeError);
  });

  it("should validate indices within `[0, size)` and return the index", () => {
    const storage = new ArrayResizableIndexed<number>({
      growthStrategy: growth(linear(4)),
      size: 4,
    });

    expect(storage.validateIndex(0, 3)).toBe(0);
    expect(storage.validateIndex(2, 3)).toBe(2);
    expect(() => storage.validateIndex(3, 3)).toThrow(RangeError);
    expect(() => storage.validateIndex(-1, 3)).toThrow(RangeError);
    expect(() => storage.validateIndex(1.5, 3)).toThrow(RangeError);
  });
});
