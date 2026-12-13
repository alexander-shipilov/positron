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

      it("should not change on `.lookahead()`", () => {
        const items = createItems(2);
        const stream = createStream(items);

        stream.lookahead(1);
        expect(stream.count).toBe(0);

        stream.consume();
        expect(stream.count).toBe(1);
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

    describe(".lookahead(nth?)", () => {
      it("should return `null` if the stream is empty", () => {
        const stream = createStream(createItems(0));

        expect(stream.lookahead()).toBeNull();
        expect(stream.lookahead(0)).toBeNull();
        expect(stream.lookahead(2)).toBeNull();
      });

      it("should default `nth` to `0` and not advance the cursor", () => {
        const items = createItems(2);
        const [a, b] = items;
        const stream = createStream(items);

        expect(stream.lookahead()).toBe(a);
        expect(stream.lookahead()).toBe(a);
        expect(stream.consume()).toBe(a);
        expect(stream.lookahead()).toBe(b);
        expect(stream.consume()).toBe(b);
        expect(stream.lookahead()).toBeNull();
      });

      it("should return the unconsumed item at offset `nth` without advancing \
          the cursor", () => {
        const items = createItems(3);
        const [a, b, c] = items;
        const stream = createStream(items);

        expect(stream.lookahead(0)).toBe(a);
        expect(stream.lookahead(1)).toBe(b);
        expect(stream.lookahead(2)).toBe(c);
        expect(stream.lookahead(3)).toBeNull();

        expect(stream.consume()).toBe(a);
        expect(stream.lookahead(0)).toBe(b);
        expect(stream.lookahead(1)).toBe(c);
        expect(stream.lookahead(2)).toBeNull();
      });

      it("should return `undefined` if `nth` is `NaN`, negative, or non-integer", () => {
        const stream = createStream(createItems(2));

        expect(stream.lookahead(-1)).toBeUndefined();
        expect(stream.lookahead(-0.1)).toBeUndefined();
        expect(stream.lookahead(1.5)).toBeUndefined();
        expect(stream.lookahead(Number.NaN)).toBeUndefined();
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
