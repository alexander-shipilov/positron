import { describe, expect, it } from "@jest/globals";

import type { ResizableOptions } from "./resizable-options";
import { AbstractResizable } from "./abstract-resizable";

interface Dimensions {
  readonly height: number;

  readonly width: number;
}

class TestResizable<
  TSize extends number | Dimensions | null,
> extends AbstractResizable<TSize> {
  public readonly snapshot: ResizableOptions<TSize>;

  public constructor(options: ResizableOptions<TSize>) {
    super(options);
    this.snapshot = this.options;
  }

  public applyResize(nextSize: TSize): TSize {
    return this.resize(nextSize);
  }
}

describe(`class ${AbstractResizable.name}<TSize>`, () => {
  it("should initialize `.size`, `.maxSize`, and a shallowly frozen \
      `options` copy", () => {
    const source: ResizableOptions<number> = {
      maxSize: 20,
      size: 10,
      comparator: (value1, value2) => value1 >= value2,
      isValid: (value) => value >= 0,
    };
    const instance = new TestResizable(source);

    expect(instance.size).toBe(10);
    expect(instance.maxSize).toBe(20);
    expect(Object.isFrozen(instance.snapshot)).toBe(true);
    expect(instance.snapshot).not.toBe(source);
  });

  it("should validate and apply upward, downward, and equal transitions \
      via protected `.resize(nextSize)`", () => {
    const instance = new TestResizable<number>({
      maxSize: 20,
      size: 10,
      comparator: (value1, value2) => value1 >= value2,
      isValid: (value) => value >= 0,
    });

    expect(instance.applyResize(20)).toBe(20);
    expect(instance.size).toBe(20);

    expect(instance.applyResize(5)).toBe(5);
    expect(instance.size).toBe(5);

    expect(instance.applyResize(5)).toBe(5);
    expect(instance.size).toBe(5);
  });

  it("should allow transitions between incomparable 2D sizes within \
      `maxSize` and throw on incomparable bounds", () => {
    const viewport = new TestResizable<Dimensions>({
      maxSize: { height: 1080, width: 1920 },
      size: { height: 600, width: 1200 },
      comparator: (v1, v2) => v1.width >= v2.width && v1.height >= v2.height,
      isValid: ({ height, width }) => width >= 0 && height >= 0,
    });

    expect(viewport.applyResize({ height: 900, width: 800 })).toEqual({
      height: 900,
      width: 800,
    });
    expect(viewport.size).toEqual({ height: 900, width: 800 });

    expect(() => {
      viewport.applyResize({ height: 600, width: 2000 });
    }).toThrow(RangeError);
    expect(viewport.size).toEqual({ height: 900, width: 800 });
  });

  it("should support domain `null` values when `isValid` and `comparator` \
      accept them", () => {
    const resizable = new TestResizable<number | null>({
      size: null,
      comparator: (v1, v2) => v1 === null || (v2 !== null && v1 >= v2),
      isValid: (value) => value === null || value >= 0,
    });

    expect(resizable.size).toBeNull();
    expect(resizable.maxSize).toBeUndefined();
    expect(resizable.applyResize(42)).toBe(42);
    expect(resizable.size).toBe(42);
  });

  it("should throw a `RangeError` for invalid initial values or values \
      exceeding `maxSize`", () => {
    const comparator = (v1: number, v2: number) => v1 >= v2;
    const isValid = (value: number) => value >= 0;

    expect(() => new TestResizable({ comparator, isValid, size: -1 })).toThrow(
      RangeError,
    );
    expect(
      () => new TestResizable({ comparator, isValid, maxSize: -1, size: 0 }),
    ).toThrow(RangeError);
    expect(
      () => new TestResizable({ comparator, isValid, maxSize: 5, size: 10 }),
    ).toThrow(RangeError);
  });
});
