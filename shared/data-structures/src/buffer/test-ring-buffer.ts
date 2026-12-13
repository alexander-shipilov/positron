import { describe, expect, it } from "@jest/globals";

import type { TestRingBufferFactory } from "./test-ring-buffer-factory";
import type { TestRingBufferItemsFactory } from "./test-ring-buffer-items-factory";

/**
 * The {@link testRingBuffer} function registers a Jest contract test suite
 * verifying that a {@link RingBuffer} implementation created by `createBuffer`
 * conforms to the {@link RingBuffer} interface specification.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @param createBuffer - Factory function producing an empty
 * {@link RingBuffer}.
 *
 * @param createItems - Factory function producing an array of `count`
 * distinct `TValue` elements.
 *
 * @public
 */
export function testRingBuffer<TValue>(
  createBuffer: TestRingBufferFactory<TValue>,
  createItems: TestRingBufferItemsFactory<TValue>,
): void {
  describe("interface RingBuffer<TValue>", () => {
    describe(".size", () => {
      it("should start at `0` and track active element count across \
          `.enqueue(value)` and `.dequeue()`", () => {
        const [a, b] = createItems(2);
        const buffer = createBuffer();

        expect(buffer.size).toBe(0);

        buffer.enqueue(a);
        expect(buffer.size).toBe(1);

        buffer.enqueue(b);
        expect(buffer.size).toBe(2);

        buffer.dequeue();
        expect(buffer.size).toBe(1);

        buffer.dequeue();
        expect(buffer.size).toBe(0);
      });
    });

    describe(".clear()", () => {
      it("should remove all active elements and reset `.size` to `0`", () => {
        const [a, b, c] = createItems(3);
        const buffer = createBuffer();

        buffer.enqueue(a);
        buffer.enqueue(b);
        buffer.clear();

        expect(buffer.size).toBe(0);
        expect(() => buffer.read(0)).toThrow(RangeError);
        expect(() => buffer.dequeue()).toThrow(RangeError);

        buffer.enqueue(c);
        expect(buffer.size).toBe(1);
        expect(buffer.read(0)).toBe(c);
      });
    });

    describe(".dequeue()", () => {
      it("should remove and return active elements in FIFO order", () => {
        const [a, b, c] = createItems(3);
        const buffer = createBuffer();

        buffer.enqueue(a);
        buffer.enqueue(b);
        expect(buffer.dequeue()).toBe(a);

        buffer.enqueue(c);
        expect(buffer.dequeue()).toBe(b);
        expect(buffer.dequeue()).toBe(c);
      });

      it("should throw a `RangeError` if the buffer is empty", () => {
        const buffer = createBuffer();

        expect(() => buffer.dequeue()).toThrow(RangeError);
      });
    });

    describe(".enqueue(value)", () => {
      it("should append elements across wrap-around and expansion", () => {
        const items = createItems(6);
        const buffer = createBuffer();

        buffer.enqueue(items[0]);
        buffer.enqueue(items[1]);
        expect(buffer.dequeue()).toBe(items[0]);

        buffer.enqueue(items[2]);
        buffer.enqueue(items[3]);
        buffer.enqueue(items[4]);
        buffer.enqueue(items[5]);

        expect(buffer.size).toBe(5);
        expect(buffer.read(0)).toBe(items[1]);
        expect(buffer.read(4)).toBe(items[5]);
      });
    });

    describe(".read(index)", () => {
      it("should return elements relative to the current front", () => {
        const [a, b, c] = createItems(3);
        const buffer = createBuffer();

        buffer.enqueue(a);
        buffer.enqueue(b);
        buffer.dequeue();
        buffer.enqueue(c);

        expect(buffer.read(0)).toBe(b);
        expect(buffer.read(1)).toBe(c);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a] = createItems(1);
        const buffer = createBuffer();

        expect(() => buffer.read(0)).toThrow(RangeError);

        buffer.enqueue(a);

        expect(() => buffer.read(-1)).toThrow(RangeError);
        expect(() => buffer.read(1)).toThrow(RangeError);
        expect(() => buffer.read(1.5)).toThrow(RangeError);
        expect(() => buffer.read(Number.NaN)).toThrow(RangeError);
      });
    });

    describe(".update(index, value)", () => {
      it("should overwrite the active element at logical `index`", () => {
        const [a, b, c, updated] = createItems(4);
        const buffer = createBuffer();

        buffer.enqueue(a);
        buffer.enqueue(b);
        buffer.dequeue();
        buffer.enqueue(c);

        buffer.update(1, updated);

        expect(buffer.read(0)).toBe(b);
        expect(buffer.read(1)).toBe(updated);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a, b] = createItems(2);
        const buffer = createBuffer();

        expect(() => {
          buffer.update(0, a);
        }).toThrow(RangeError);

        buffer.enqueue(a);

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
  });
}
