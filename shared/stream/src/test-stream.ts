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
 * @param createStream - Factory function producing a {@link Stream} seeded
 * with the given items.
 *
 * @param createItems - Factory function producing an array of `count`
 * distinct `TItem` elements.
 *
 * @public
 */
export function testStream<TItem extends StreamItem>(
  createStream: TestStreamFactory<TItem>,
  createItems: TestStreamItemsFactory<TItem>,
): void {
  describe("interface Stream<TItem>", () => {
    describe(".count", () => {
      it("should start at `0` before any item is consumed", () => {
        const stream = createStream(createItems(2));

        expect(stream.count).toBe(0);
      });

      it("should increment on each `.consume()` and stop advancing after \
          EOF", () => {
        const items = createItems(2);
        const stream = createStream(items);

        expect(stream.consume()).toBe(items[0]);
        expect(stream.count).toBe(1);

        expect(stream.consume()).toBe(items[1]);
        expect(stream.count).toBe(2);

        expect(stream.consume()).toBeNull();
        expect(stream.count).toBe(2);

        expect(stream.consume()).toBeNull();
        expect(stream.count).toBe(2);
      });

      it("should not change on `.peek()` or `.lookahead()` and should \
          decrement on `.reconsume()`", () => {
        const items = createItems(2);
        const stream = createStream(items);

        stream.peek(1);
        stream.lookahead(2);
        expect(stream.count).toBe(0);

        stream.consume();
        expect(stream.count).toBe(1);

        stream.reconsume();
        expect(stream.count).toBe(0);
      });
    });

    describe(".consume()", () => {
      it("should return `null` immediately if the stream is empty", () => {
        const stream = createStream(createItems(0));

        expect(stream.consume()).toBeNull();
        expect(stream.consume()).toBeNull();
      });

      it("should yield items sequentially and return `null` at the end", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        expect(stream.consume()).toBe(b);
        expect(stream.consume()).toBe(c);
        expect(stream.consume()).toBeNull();
        expect(stream.consume()).toBeNull();
      });
    });

    describe(".lookahead(count?)", () => {
      it("should return `[null]` if the stream is empty and `count >= 1`", () => {
        const stream = createStream(createItems(0));

        expect(stream.lookahead()).toEqual([null]);
        expect(stream.lookahead(3)).toEqual([null]);
      });

      it("should return an empty array if `count` is less than `1` or `NaN`", () => {
        const items = createItems(2);
        const [a] = items;
        const stream = createStream(items);

        expect(stream.lookahead(0)).toEqual([]);
        expect(stream.lookahead(-1)).toEqual([]);
        expect(stream.lookahead(Number.NaN)).toEqual([]);
        expect(stream.consume()).toBe(a);
      });

      it("should default `count` to `1` and not advance the cursor", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.lookahead()).toEqual([a]);
        expect(stream.lookahead()).toEqual([a]);
        expect(stream.consume()).toBe(a);
        expect(stream.lookahead()).toEqual([b]);
      });

      it("should return upcoming `count` items without consuming them", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.lookahead(2)).toEqual([a, b]);
        expect(stream.lookahead(3)).toEqual([a, b, c]);
        expect(stream.consume()).toBe(a);
        expect(stream.lookahead(2)).toEqual([b, c]);
      });

      it("should truncate non-integer `count` toward zero", () => {
        const items = createItems(3);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.lookahead(2.9)).toEqual([a, b]);
        expect(stream.lookahead(0.9)).toEqual([]);
      });

      it("should append `null` once if `count` exceeds remaining items", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.lookahead(5)).toEqual([a, b, null]);
        expect(stream.consume()).toBe(a);
        expect(stream.lookahead(5)).toEqual([b, null]);
        expect(stream.consume()).toBe(b);
        expect(stream.lookahead(5)).toEqual([null]);
      });

      it("should include the reconsumed item first if `.reconsume()` was called", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        stream.reconsume();

        expect(stream.lookahead(2)).toEqual([a, b]);
        expect(stream.lookahead(4)).toEqual([a, b, c, null]);
        expect(stream.consume()).toBe(a);
      });
    });

    describe(".peek(nth?)", () => {
      it("should return `null` if the stream is empty", () => {
        const stream = createStream(createItems(0));

        expect(stream.peek()).toBeNull();
        expect(stream.peek(0)).toBeNull();
        expect(stream.peek(2)).toBeNull();
      });

      it("should default `nth` to `0` and not advance the cursor", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.peek()).toBe(a);
        expect(stream.peek()).toBe(a);
        expect(stream.consume()).toBe(a);
        expect(stream.peek()).toBe(b);
        expect(stream.consume()).toBe(b);
        expect(stream.peek()).toBeNull();
      });

      it("should return the unconsumed item at offset `nth` without advancing \
          the cursor", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.peek(0)).toBe(a);
        expect(stream.peek(1)).toBe(b);
        expect(stream.peek(2)).toBe(c);
        expect(stream.peek(3)).toBeNull();

        expect(stream.consume()).toBe(a);
        expect(stream.peek(0)).toBe(b);
        expect(stream.peek(1)).toBe(c);
        expect(stream.peek(2)).toBeNull();
      });

      it("should shift offsets by `1` if `.reconsume()` was called \
          beforehand", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        stream.reconsume();

        expect(stream.peek(0)).toBe(a);
        expect(stream.peek(1)).toBe(b);
        expect(stream.peek(2)).toBe(c);
        expect(stream.peek(3)).toBeNull();
      });

      it("should return `undefined` if `nth` is `NaN`, negative, or non-integer", () => {
        const stream = createStream(createItems(2));

        expect(stream.peek(-1)).toBeUndefined();
        expect(stream.peek(-0.1)).toBeUndefined();
        expect(stream.peek(1.5)).toBeUndefined();
        expect(stream.peek(Number.NaN)).toBeUndefined();
      });
    });

    describe(".reconsume()", () => {
      it("should be a safe no-op before any item has been consumed", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.reconsume()).toBeUndefined();
        expect(stream.peek()).toBe(a);
        expect(stream.consume()).toBe(a);
        expect(stream.consume()).toBe(b);
      });

      it("should rewind the most recently consumed item once", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        expect(stream.reconsume()).toBe(a);
        expect(stream.consume()).toBe(a);
        expect(stream.consume()).toBe(b);
        expect(stream.consume()).toBeNull();
      });

      it("should be idempotent across multiple consecutive calls", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        expect(stream.reconsume()).toBe(a);
        expect(stream.reconsume()).toBeUndefined();
        expect(stream.reconsume()).toBeUndefined();

        expect(stream.consume()).toBe(a);
        expect(stream.consume()).toBe(b);
      });

      it("should be a no-op after `null` has been consumed", () => {
        const items = createItems(1);
        const [a] = items;
        const stream = createStream(items);

        expect(stream.consume()).toBe(a);
        expect(stream.consume()).toBeNull();

        expect(stream.reconsume()).toBeUndefined();
        expect(stream.peek()).toBeNull();
        expect(stream.consume()).toBeNull();
      });
    });

    describe("[Symbol.iterator]()", () => {
      it("should yield `[item, index]` entries until `null` and return `null` \
          on completion", () => {
        const items = createItems(3);
        const stream = createStream(items);
        const collected: [TItem, number][] = [];

        for (const entry of stream) {
          collected.push(entry);
        }

        expect(collected).toEqual([
          [items[0], 0],
          [items[1], 1],
          [items[2], 2],
        ]);
        expect(stream.count).toBe(3);
      });

      it("should complete immediately with `null` if the stream is \
          empty", () => {
        const stream = createStream(createItems(0));
        const iterator = stream[Symbol.iterator]();

        expect(iterator.next()).toEqual({ done: true, value: null });
      });
    });
  });
}
