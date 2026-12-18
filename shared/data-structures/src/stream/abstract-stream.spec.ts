import { describe, expect, it } from "@jest/globals";

import type { Nullish, TypeGuard } from "@positron/utils";
import { isNull } from "@positron/utils";

import { growth } from "../growth/growth";
import { linear } from "../growth/linear";

import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import type { StreamOptions } from "./stream-options";
import { createNext } from "./__fixtures__/stream.fixtures";
import { SpyCache } from "./__mocks__/spy-cache";
import { AbstractStream } from "./abstract-stream";
import { testStream } from "./test-stream";

class TestStream<TItem extends StreamItem> extends AbstractStream<
  Nullish<TItem>,
  null
> {
  public readonly isEnd: TypeGuard<Nullish<TItem>, null> = isNull;

  protected readonly next: StreamNext<Nullish<TItem>>;

  public constructor(
    next: StreamNext<Nullish<TItem>>,
    options?: StreamOptions<Nullish<TItem>>,
  ) {
    super(options);
    this.next = next;
  }
}

describe("abstract class AbstractStream<TItem, TEnd>", () => {
  testStream<Nullish<number>, null>(
    (items, end) => new TestStream(createNext(items, end)),
    (count) => Array.from({ length: count }, (_, index) => index),
    null,
  );

  describe("new(options?)", () => {
    it("should instantiate `options.Cache` with `options.cache` and route \
        lookahead through it", () => {
      const customGrowth = growth(linear(4));
      const next = createNext<Nullish<number>>([0, 1, 2], null);
      let activeCache: SpyCache<Nullish<number>> | undefined;

      class BoundSpyCache extends SpyCache<Nullish<number>> {
        public constructor(
          options: ConstructorParameters<typeof SpyCache<Nullish<number>>>[0],
        ) {
          super(options);
          // eslint-disable-next-line @typescript-eslint/no-this-alias
          activeCache = this;
        }
      }

      const stream = new TestStream(next, {
        Cache: BoundSpyCache,
        cache: {
          growthStrategy: customGrowth,
          size: 4,
        },
      });

      expect(activeCache?.received).toEqual([
        {
          growthStrategy: customGrowth,
          size: 4,
        },
      ]);
      expect(stream.lookahead(2)).toBe(2);
      expect(activeCache?.enqueueSpy).toHaveBeenCalledTimes(3);

      expect(stream.read()).toBe(0);
      expect(activeCache?.dequeueSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe(".read()", () => {
    it("should not call `next` again if called repeatedly after `end`", () => {
      const next = createNext<Nullish<string>>(["a"], null);
      const stream = new TestStream(next);

      expect(stream.read()).toBe("a");
      expect(stream.read()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);

      expect(stream.read()).toBeNull();
      expect(stream.read()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);
    });
  });

  describe(".lookahead(nth?)", () => {
    it("should reuse cached items across `.lookahead(nth)` calls without \
        calling `next` redundantly", () => {
      const next = createNext<Nullish<string>>(["a", "b", "c"], null);
      const stream = new TestStream(next);

      expect(stream.lookahead(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);

      expect(stream.lookahead(0)).toBe("a");
      expect(stream.lookahead(1)).toBe("b");
      expect(stream.lookahead(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);
    });
  });
});
