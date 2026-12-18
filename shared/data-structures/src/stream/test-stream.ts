import { describe, expect, it } from "@jest/globals";

import type { StreamItem } from "./stream-item";
import type { TestStreamFactory } from "./test-stream-factory";
import type { TestStreamItemsFactory } from "./test-stream-items-factory";

/**
 * The {@link testStream} function registers a Jest contract test suite
 * verifying that a {@link Stream} implementation created by `createStream`
 * conforms to the {@link Stream} interface specification.
 *
 * @typeParam TItem - The type of items yielded by the stream under test.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @param createStream - Factory function producing a {@link Stream} seeded
 * with `items` and terminated by `end`.
 *
 * @param createItems - Factory function producing an array of `count`
 * distinct non-terminal `TItem` elements.
 *
 * @param end - The terminal end item yielded at the end of the stream.
 *
 * @public
 */
export function testStream<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
>(
  createStream: TestStreamFactory<TItem, TEnd>,
  createItems: TestStreamItemsFactory<TItem>,
  end: TEnd,
): void {
  describe("interface Stream<TItem, TEnd>", () => {
    describe(".isEnd", () => {
      it("should return `false` for non-terminal items and `true` for \
          `end`", () => {
        const [a, b] = createItems(2);
        const stream = createStream([a, b], end);

        expect(stream.isEnd(a)).toBe(false);
        expect(stream.isEnd(b)).toBe(false);
        expect(stream.isEnd(end)).toBe(true);
      });
    });

    describe(".size", () => {
      it("should start at `0` before any item is read", () => {
        const stream = createStream(createItems(2), end);

        expect(stream.size).toBe(0);
      });

      it("should count the first terminal end item once and stop growing \
          afterward", () => {
        const items = createItems(2);
        const stream = createStream(items, end);

        expect(stream.read()).toBe(items[0]);
        expect(stream.size).toBe(1);

        expect(stream.read()).toBe(items[1]);
        expect(stream.size).toBe(2);

        expect(stream.read()).toBe(end);
        expect(stream.size).toBe(3);

        expect(stream.read()).toBe(end);
        expect(stream.size).toBe(3);
      });

      it("should count the first terminal end item even after \
          `.lookahead(nth)`", () => {
        const items = createItems(1);
        const stream = createStream(items, end);

        expect(stream.lookahead(1)).toBe(end);
        expect(stream.size).toBe(0);

        expect(stream.read()).toBe(items[0]);
        expect(stream.size).toBe(1);

        expect(stream.read()).toBe(end);
        expect(stream.size).toBe(2);

        expect(stream.read()).toBe(end);
        expect(stream.size).toBe(2);
      });
    });

    describe(".read()", () => {
      it("should yield `end` immediately if the stream has no items", () => {
        const stream = createStream(createItems(0), end);

        expect(stream.read()).toBe(end);
        expect(stream.read()).toBe(end);
      });

      it("should yield items sequentially and repeat `end` afterward", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items, end);

        expect(stream.read()).toBe(a);
        expect(stream.read()).toBe(b);
        expect(stream.read()).toBe(c);
        expect(stream.read()).toBe(end);
        expect(stream.read()).toBe(end);
      });
    });

    describe(".lookahead(nth?)", () => {
      it("should return `end` if the stream has no items", () => {
        const stream = createStream(createItems(0), end);

        expect(stream.lookahead()).toBe(end);
        expect(stream.lookahead(0)).toBe(end);
        expect(stream.lookahead(2)).toBe(end);
      });

      it("should default `nth` to `0` and preserve unread items after \
          peeking past `end`", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items, end);

        expect(stream.lookahead(5)).toBe(end);
        expect(stream.lookahead()).toBe(a);
        expect(stream.lookahead(1)).toBe(b);
        expect(stream.lookahead(2)).toBe(end);

        expect(stream.read()).toBe(a);
        expect(stream.lookahead(0)).toBe(b);
        expect(stream.read()).toBe(b);
        expect(stream.lookahead(0)).toBe(end);
        expect(stream.read()).toBe(end);
        expect(stream.lookahead(0)).toBe(end);
        expect(stream.lookahead(3)).toBe(end);
      });

      it("should throw `RangeError` if `nth` is negative, fractional, \
          `NaN`, or `Infinity`", () => {
        const stream = createStream(createItems(2), end);

        expect(() => stream.lookahead(-1)).toThrow(RangeError);
        expect(() => stream.lookahead(-0.1)).toThrow(RangeError);
        expect(() => stream.lookahead(1.5)).toThrow(RangeError);
        expect(() => stream.lookahead(Number.NaN)).toThrow(RangeError);
        expect(() => stream.lookahead(Number.POSITIVE_INFINITY)).toThrow(
          RangeError,
        );
      });
    });

    describe(".[Symbol.iterator]()", () => {
      it("should yield `[item, index]` entries and complete with \
          `[end, index]`", () => {
        const items = createItems(3);
        const stream = createStream(items, end);
        const iterator = stream[Symbol.iterator]();

        expect(iterator.next()).toEqual({ done: false, value: [items[0], 0] });
        expect(iterator.next()).toEqual({ done: false, value: [items[1], 1] });
        expect(iterator.next()).toEqual({ done: false, value: [items[2], 2] });
        expect(iterator.next()).toEqual({ done: true, value: [end, 3] });
        expect(iterator.next()).toEqual({ done: true, value: [end, 3] });
        expect(stream.size).toBe(4);
      });

      it("should complete immediately with `[end, 0]` if empty", () => {
        const stream = createStream(createItems(0), end);
        const iterator = stream[Symbol.iterator]();

        expect(iterator.next()).toEqual({ done: true, value: [end, 0] });
        expect(stream.size).toBe(1);
      });
    });
  });
}
