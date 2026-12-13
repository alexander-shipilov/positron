import { describe, expect, it } from "@jest/globals";

import type { StreamItem } from "./stream-item";
import type { TestStreamCacheFactory } from "./test-stream-cache-factory";
import type { TestStreamCacheItemsFactory } from "./test-stream-cache-items-factory";

/**
 * The {@link testStreamCache} function registers a Jest contract test suite
 * verifying that a {@link StreamCache} implementation created by `createCache`
 * conforms to the {@link StreamCache} interface specification.
 *
 * @typeParam TItem - The type of cached stream items under test.
 *
 * @param createCache - Factory function producing an empty
 * {@link StreamCache}.
 *
 * @param createItems - Factory function producing an array of `count`
 * distinct `TItem` elements.
 *
 * @public
 */
export function testStreamCache<TItem extends StreamItem>(
  createCache: TestStreamCacheFactory<TItem>,
  createItems: TestStreamCacheItemsFactory<TItem>,
): void {
  describe("interface StreamCache<TItem>", () => {
    describe(".size", () => {
      it("should start at `0` and track items across `.enqueue(item)` and \
          `.dequeue()`", () => {
        const [a, b] = createItems(2);
        const cache = createCache();

        expect(cache.size).toBe(0);

        cache.enqueue(a);
        expect(cache.size).toBe(1);

        cache.enqueue(b);
        expect(cache.size).toBe(2);

        cache.read(0);
        expect(cache.size).toBe(2);

        cache.dequeue();
        expect(cache.size).toBe(1);

        cache.dequeue();
        expect(cache.size).toBe(0);
      });
    });

    describe(".dequeue()", () => {
      it("should remove and return cached items in FIFO order", () => {
        const [a, b, c] = createItems(3);
        const cache = createCache();

        cache.enqueue(a);
        cache.enqueue(b);
        expect(cache.dequeue()).toBe(a);

        cache.enqueue(c);
        expect(cache.dequeue()).toBe(b);
        expect(cache.dequeue()).toBe(c);
      });

      it("should throw a `RangeError` if the cache is empty", () => {
        const cache = createCache();

        expect(() => cache.dequeue()).toThrow(RangeError);
      });
    });

    describe(".enqueue(item)", () => {
      it("should append items sequentially to the back of the cache", () => {
        const items = createItems(4);
        const cache = createCache();

        items.forEach((item) => {
          cache.enqueue(item);
        });

        expect(cache.size).toBe(4);
        expect(cache.read(0)).toBe(items[0]);
        expect(cache.read(3)).toBe(items[3]);
      });
    });

    describe(".read(index)", () => {
      it("should return cached items relative to the current front", () => {
        const [a, b, c] = createItems(3);
        const cache = createCache();

        cache.enqueue(a);
        cache.enqueue(b);
        cache.dequeue();
        cache.enqueue(c);

        expect(cache.read(0)).toBe(b);
        expect(cache.read(1)).toBe(c);
      });

      it("should throw a `RangeError` if `index` is out of bounds", () => {
        const [a] = createItems(1);
        const cache = createCache();

        expect(() => cache.read(0)).toThrow(RangeError);

        cache.enqueue(a);

        expect(() => cache.read(-1)).toThrow(RangeError);
        expect(() => cache.read(1)).toThrow(RangeError);
        expect(() => cache.read(1.5)).toThrow(RangeError);
        expect(() => cache.read(Number.NaN)).toThrow(RangeError);
      });
    });
  });
}
