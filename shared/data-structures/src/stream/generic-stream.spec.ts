import { describe, expect, it, jest } from "@jest/globals";

import { ArrayRingBuffer } from "../array/array-ring-buffer";
import { growth } from "../growth/growth";
import { linear } from "../growth/linear";

import type { StreamCacheClass } from "./stream-cache-class";
import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic-stream";
import { testStream } from "./test-stream";

describe(`class ${GenericStream.name}`, () => {
  testStream(
    (items) => new GenericStream(createNext(items)),
    (count) => Array.from({ length: count }, (_, index) => index),
  );

  describe("new(next, options?)", () => {
    it("should instantiate `options.Cache` with `options.cache` and route \
        lookahead through it", () => {
      const enqueue = jest.fn<(item: number) => void>();
      const dequeue = jest.fn<() => number>();
      const received: ConstructorParameters<StreamCacheClass<number>>[] = [];

      class SpyCache extends ArrayRingBuffer<number> {
        public constructor(
          options: ConstructorParameters<StreamCacheClass<number>>[0],
        ) {
          super(options);
          received.push([options]);
        }

        public override dequeue(): number {
          dequeue();

          return super.dequeue();
        }

        public override enqueue(item: number): void {
          enqueue(item);
          super.enqueue(item);
        }
      }

      const customGrowth = growth(linear(4));
      const next = createNext([0, 1, 2]);
      const stream = new GenericStream<number>(next, {
        Cache: SpyCache,
        cache: {
          growthStrategy: customGrowth,
          size: 4,
        },
      });

      expect(received).toEqual([
        [
          {
            growthStrategy: customGrowth,
            size: 4,
          },
        ],
      ]);

      expect(stream.lookahead(2)).toBe(2);
      expect(enqueue).toHaveBeenCalledTimes(3);

      expect(stream.consume()).toBe(0);
      expect(dequeue).toHaveBeenCalledTimes(1);
    });
  });

  describe(".consume()", () => {
    it("should not call `next` again if called repeatedly after `null`", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.consume()).toBe("a");
      expect(stream.consume()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);

      expect(stream.consume()).toBeNull();
      expect(stream.consume()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);
    });
  });

  describe(".lookahead(nth?)", () => {
    it("should reuse cached items across `.lookahead(nth)` calls without \
        calling `next` redundantly", () => {
      const next = createNext(["a", "b", "c"]);
      const stream = new GenericStream(next);

      expect(stream.lookahead(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);

      expect(stream.lookahead(0)).toBe("a");
      expect(stream.lookahead(1)).toBe("b");
      expect(stream.lookahead(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);
    });

    it("should return `undefined` without calling `next` when `nth` is \
        `Infinity`", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.lookahead(Number.POSITIVE_INFINITY)).toBeUndefined();
      expect(next).not.toHaveBeenCalled();
    });
  });
});
