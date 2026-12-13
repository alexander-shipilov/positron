import { describe, expect, it } from "@jest/globals";

import type { Numeric } from "@positron/utils";
import { never } from "@positron/utils";

import type { IndexedBinaryClass } from "../../indexed/indexed-binary-class";
import type { IndexedLinearBuffer } from "../../indexed/indexed-linear-buffer";
import type { ResizableIndexedOptions } from "../../indexed/resizable-indexed-options";
import { testLinearBuffer } from "../../buffer/test-linear-buffer";

export function testNumericLinearBuffer(
  constructor: string,
  create: (
    Indexed: IndexedBinaryClass<Numeric>,
    opts: ResizableIndexedOptions,
  ) => IndexedLinearBuffer<Numeric>,
) {
  const defaultOptions: ResizableIndexedOptions = {
    size: 2,
    growthStrategy: (current) => current * 2,
  };

  testLinearBuffer(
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

    it("should allow `size` equal to `maxSize`", () => {
      const buffer = create(Int32Array, {
        maxSize: 2,
        size: 2,
        growthStrategy: () => never(),
      });

      expect(buffer.write(10)).toBe(0);
      expect(buffer.write(20)).toBe(1);
      expect(() => buffer.write(30)).toThrow();
    });
  });

  describe(".write(value)", () => {
    it("should grow capacity when reached and preserve written \
        elements", () => {
      const buffer = create(Int32Array, {
        size: 2,
        growthStrategy: (value) => value + 2,
      });

      for (let i = 0; i < 6; i++) {
        expect(buffer.write(i * 10)).toBe(i);
      }

      expect(buffer.size).toBe(6);

      for (let i = 0; i < 6; i++) {
        expect(buffer.read(i)).toBe(i * 10);
      }
    });

    it("should support floating-point and `bigint` typed arrays", () => {
      const floats = create(Float64Array, defaultOptions);
      const bigints = create(BigInt64Array, defaultOptions);

      floats.write(1.25);
      floats.write(2.5);
      floats.write(3.75);

      expect(floats.read(0)).toBe(1.25);
      expect(floats.read(1)).toBe(2.5);
      expect(floats.read(2)).toBe(3.75);

      bigints.write(10n);
      bigints.write(20n);
      bigints.write(30n);

      expect(bigints.read(0)).toBe(10n);
      expect(bigints.read(1)).toBe(20n);
      expect(bigints.read(2)).toBe(30n);
    });

    it("should throw a `RangeError` when `maxSize` is exceeded", () => {
      const buffer = create(Uint8Array, {
        ...defaultOptions,
        maxSize: 3,
        size: 2,
      });

      buffer.write(1);
      buffer.write(2);
      buffer.write(3);

      expect(() => buffer.write(4)).toThrow(RangeError);
    });
  });
}
