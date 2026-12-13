import { describe, expect, it } from "@jest/globals";

import type { TestLinearBufferFactory } from "./test-linear-buffer-factory";
import type { TestLinearBufferItemsFactory } from "./test-linear-buffer-items-factory";

/**
 * The {@link testLinearBuffer} function registers a Jest contract test suite
 * verifying that a {@link LinearBuffer} implementation created by
 * `createBuffer` conforms to the {@link LinearBuffer} interface specification.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @param createBuffer - Factory function producing an empty
 * {@link LinearBuffer}.
 *
 * @param createItems - Factory function producing an array of `count`
 * distinct `TValue` elements.
 *
 * @public
 */
export function testLinearBuffer<TValue>(
  createBuffer: TestLinearBufferFactory<TValue>,
  createItems: TestLinearBufferItemsFactory<TValue>,
): void {
  describe("interface LinearBuffer<TValue>", () => {
    describe(".size", () => {
      it("should start at `0` before any item is written", () => {
        const buffer = createBuffer();

        expect(buffer.size).toBe(0);
      });

      it("should increment on each `.write(value)` and remain unchanged on \
          `.read(index)` and `.update(index, value)`", () => {
        const [a, b, c] = createItems(3);
        const buffer = createBuffer();

        buffer.write(a);
        expect(buffer.size).toBe(1);

        buffer.write(b);
        expect(buffer.size).toBe(2);

        buffer.read(0);
        expect(buffer.size).toBe(2);

        buffer.update(1, c);
        expect(buffer.size).toBe(2);
      });
    });

    describe(".discardFrom(index)", () => {
      it("should discard elements starting at `index`, reduce `.size`, and \
          overwrite discarded slots on subsequent `.write(value)` calls", () => {
        const [a, b, c, d] = createItems(4);
        const buffer = createBuffer();

        buffer.write(a);
        const rollback = buffer.write(b);
        buffer.write(c);

        buffer.discardFrom(rollback);

        expect(buffer.size).toBe(1);
        expect(buffer.read(0)).toBe(a);
        expect(() => buffer.read(1)).toThrow(RangeError);

        expect(buffer.write(d)).toBe(1);
        expect(buffer.size).toBe(2);
        expect(buffer.read(1)).toBe(d);
      });

      it("should discard all elements when `index` is `0`", () => {
        const [a, b] = createItems(2);
        const buffer = createBuffer();

        const start = buffer.write(a);
        buffer.write(b);

        buffer.discardFrom(start);

        expect(buffer.size).toBe(0);
        expect(() => buffer.read(0)).toThrow(RangeError);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a] = createItems(1);
        const buffer = createBuffer();

        expect(() => {
          buffer.discardFrom(0);
        }).toThrow(RangeError);

        buffer.write(a);

        expect(() => {
          buffer.discardFrom(-1);
        }).toThrow(RangeError);
        expect(() => {
          buffer.discardFrom(1);
        }).toThrow(RangeError);
        expect(() => {
          buffer.discardFrom(1.5);
        }).toThrow(RangeError);
        expect(() => {
          buffer.discardFrom(Number.NaN);
        }).toThrow(RangeError);
      });
    });

    describe(".read(index)", () => {
      it("should return the written value at `index`", () => {
        const items = createItems(3);
        const buffer = createBuffer();

        items.forEach((item) => {
          buffer.write(item);
        });

        expect(buffer.read(0)).toBe(items[0]);
        expect(buffer.read(1)).toBe(items[1]);
        expect(buffer.read(2)).toBe(items[2]);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a] = createItems(1);
        const buffer = createBuffer();

        expect(() => buffer.read(0)).toThrow(RangeError);

        buffer.write(a);

        expect(() => buffer.read(-1)).toThrow(RangeError);
        expect(() => buffer.read(1)).toThrow(RangeError);
        expect(() => buffer.read(1.5)).toThrow(RangeError);
        expect(() => buffer.read(Number.NaN)).toThrow(RangeError);
      });
    });

    describe(".update(index, value)", () => {
      it("should overwrite the element at `index` without affecting \
          neighboring elements", () => {
        const [a, b, c, updated] = createItems(4);
        const buffer = createBuffer();

        buffer.write(a);
        buffer.write(b);
        buffer.write(c);

        buffer.update(1, updated);

        expect(buffer.read(0)).toBe(a);
        expect(buffer.read(1)).toBe(updated);
        expect(buffer.read(2)).toBe(c);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a, b] = createItems(2);
        const buffer = createBuffer();

        expect(() => {
          buffer.update(0, a);
        }).toThrow(RangeError);

        buffer.write(a);

        expect(() => {
          buffer.update(-1, b);
        }).toThrow(RangeError);
        expect(() => {
          buffer.update(1, b);
        }).toThrow(RangeError);
        expect(() => {
          buffer.update(1.5, b);
        }).toThrow(RangeError);
        expect(() => {
          buffer.update(Number.NaN, b);
        }).toThrow(RangeError);
      });
    });

    describe(".write(value)", () => {
      it("should append `value` sequentially and return its zero-based \
          index", () => {
        const [a, b, c] = createItems(3);
        const buffer = createBuffer();

        expect(buffer.write(a)).toBe(0);
        expect(buffer.write(b)).toBe(1);
        expect(buffer.write(c)).toBe(2);
      });
    });
  });
}
