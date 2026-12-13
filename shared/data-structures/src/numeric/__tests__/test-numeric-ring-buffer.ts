import { describe, expect, it } from "@jest/globals";

import type { Numeric } from "@positron/utils";
import { never } from "@positron/utils";

import type { IndexedBinaryClass } from "../../indexed/indexed-binary-class";
import type { IndexedRingBuffer } from "../../indexed/indexed-ring-buffer";
import type { ResizableIndexedOptions } from "../../indexed/resizable-indexed-options";
import { testRingBuffer } from "../../buffer/test-ring-buffer";

export function testNumericRingBuffer(
  constructor: string,
  create: (
    Indexed: IndexedBinaryClass<Numeric>,
    opts: ResizableIndexedOptions,
  ) => IndexedRingBuffer<Numeric>,
) {
  const defaultOptions: ResizableIndexedOptions = {
    size: 2,
    growthStrategy: (current) => current * 2,
  };

  testRingBuffer(
    () => create(Int32Array, defaultOptions),
    (length) => Array.from({ length }, (_, index) => index + 1),
  );

  describe(constructor, () => {
    it("should throw a `RangeError` if `size` is negative or not \
        a safe integer", () => {
      const invalid = [-1, 1.5, Number.NaN];

      invalid.forEach((size) => {
        expect(() => create(Int32Array, { ...defaultOptions, size })).toThrow(
          RangeError,
        );
      });
    });

    it("should throw a `RangeError` if `maxSize` is negative or not a \
        safe integer", () => {
      const invalid = [-1, 1.5, Number.POSITIVE_INFINITY];

      invalid.forEach((maxSize) => {
        expect(() =>
          create(Int32Array, { ...defaultOptions, maxSize }),
        ).toThrow(RangeError);
      });
    });

    it("should throw a `RangeError` if `size` exceeds `maxSize`", () => {
      expect(() =>
        create(Int32Array, { ...defaultOptions, maxSize: 8, size: 16 }),
      ).toThrow(RangeError);
    });

    it("should forbid growth when `size` equals `maxSize`", () => {
      const buffer = create(Int32Array, {
        maxSize: 2,
        size: 2,
        growthStrategy: () => never(),
      });

      buffer.enqueue(10);
      buffer.enqueue(20);
      expect(() => {
        buffer.enqueue(30);
      }).toThrow();
    });
  });

  describe(".enqueue(value)", () => {
    it("should rotate wrapped elements in order on expansion", () => {
      const buffer = create(Int32Array, {
        size: 3,
        growthStrategy: (value) => value + 1,
      });

      buffer.enqueue(1);
      buffer.enqueue(2);
      buffer.enqueue(3);
      expect(buffer.dequeue()).toBe(1);

      buffer.enqueue(4);
      buffer.enqueue(5);

      expect(buffer.size).toBe(4);
      expect(buffer.read(0)).toBe(2);
      expect(buffer.read(1)).toBe(3);
      expect(buffer.read(2)).toBe(4);
      expect(buffer.read(3)).toBe(5);
    });
  });
}
