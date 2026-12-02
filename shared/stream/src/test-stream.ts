import { describe, expect, it } from "@jest/globals";

import type { TestStreamFactory } from "./test-stream-factory";

/**
 * The {@link testStream} function registers a Jest contract test suite that
 * verifies any {@link Stream} implementation against the {@link Stream}
 * interface specification.
 *
 * @param createStream - A {@link TestStreamFactory} used to instantiate the
 * {@link Stream} implementation under test for each test case.
 *
 * @public
 */
export function testStream(createStream: TestStreamFactory): void {
  describe("interface Stream", () => {
    describe(".consume()", () => {
      it("should return items sequentially and return `null` once the end of \
          the stream is reached", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.consume()).toBe("c");
        expect(stream.consume()).toBe(null);
        expect(stream.consume()).toBe(null);
      });

      it("should return `null` immediately if the stream is empty", () => {
        const stream = createStream([]);

        expect(stream.consume()).toBeNull();
        expect(stream.consume()).toBeNull();
      });

      it("should return falsy and nullish items without losing them if \
          the item is `0`, `''`, `false`", () => {
        const stream = createStream([0, "", false]);

        expect(stream.consume()).toBe(0);
        expect(stream.consume()).toBe("");
        expect(stream.consume()).toBe(false);
        expect(stream.consume()).toBeNull();
      });
    });

    describe(".lookahead(count?)", () => {
      it("should return an array with the next `1` item if `count` is \
          omitted", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead()).toEqual(["a"]);
        expect(stream.consume()).toBe("a");
      });

      it("should return the next `count` items without advancing the \
          cursor if `count` is a positive integer", () => {
        const stream = createStream(["a", "b", "c", "d"]);

        expect(stream.lookahead(3)).toEqual(["a", "b", "c"]);
        expect(stream.lookahead(2)).toEqual(["a", "b"]);

        expect(stream.consume()).toBe("a");
        expect(stream.lookahead(3)).toEqual(["b", "c", "d"]);
      });

      it("should return all remaining items with `null` at the end \
          if `count` exceeds the number of remaining items", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(5)).toEqual(["a", "b", null]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.lookahead(5)).toEqual([null]);
      });

      it("should return `[null]` if the stream is empty and `count` is \
          at least `1`", () => {
        const stream = createStream([]);

        expect(stream.lookahead()).toEqual([null]);
        expect(stream.lookahead(3)).toEqual([null]);
      });

      it("should read all remaining items up to `null` if `count` is \
          `Infinity`", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(Number.POSITIVE_INFINITY)).toEqual(
          ["a", "b", null], //
        );
      });

      it("should return an empty array if `count` is equal to `0`", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(0)).toEqual([]);
      });

      it("should return an empty array if `count` is negative", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(-3)).toEqual([]);
        expect(stream.lookahead(-0.5)).toEqual([]);
      });

      it("should return an empty array if `count` is `NaN` even after `null` \
          has been reached", () => {
        const stream = createStream(["a"]);

        expect(stream.lookahead(Number.NaN)).toEqual([]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBeNull();
        expect(stream.lookahead(Number.NaN)).toEqual([]);
      });

      it("should truncate `count` toward zero if `count` is a fractional \
          number", () => {
        const stream = createStream(["a", "b", "c", "d"]);

        expect(stream.lookahead(2.9)).toEqual(["a", "b"]);
        expect(stream.lookahead(0.9)).toEqual([]);
      });

      it("should return a shallow copy so external mutations do not corrupt \
          the internal cache if the returned array is modified", () => {
        const stream = createStream(["a", "b", "c"] as string[]);

        const preview = stream.lookahead(2);
        preview.push("x");
        preview[0] = "z";

        expect(stream.lookahead(2)).toEqual(["a", "b"]);
        expect(stream.consume()).toBe("a");
      });

      it("should include the reconsumed item at index `0` if \
          `.reconsume()` was called beforehand", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.consume()).toBe("a");
        stream.reconsume();
        expect(stream.lookahead(2)).toEqual(["a", "b"]);

        expect(stream.lookahead(4)).toEqual(["a", "b", "c", null]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
      });
    });

    describe(".peek(nth?)", () => {
      it("should return the unconsumed item at offset `nth` without advancing \
          the cursor", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.peek(0)).toBe("a");
        expect(stream.peek(1)).toBe("b");
        expect(stream.peek(2)).toBe("c");
        expect(stream.peek(3)).toBeNull();
        expect(stream.peek(1.9)).toBeUndefined();

        expect(stream.consume()).toBe("a");
        expect(stream.peek(0)).toBe("b");
        expect(stream.peek(1)).toBe("c");
        expect(stream.peek(2)).toBeNull();
      });

      it("should shift offsets by `1` if `.reconsume()` was called \
          beforehand", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.consume()).toBe("a");
        stream.reconsume();

        expect(stream.peek(0)).toBe("a");
        expect(stream.peek(1)).toBe("b");
        expect(stream.peek(2)).toBe("c");
        expect(stream.peek(3)).toBeNull();
      });

      it("should return `undefined` if `nth` is `NaN` or negative or non-valid \
          index", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.peek(-1)).toBeUndefined();
        expect(stream.peek(-0.1)).toBeUndefined();
        expect(stream.peek(Number.NaN)).toBeUndefined();
        expect(stream.peek(1.1)).toBeUndefined();
      });

      it("should return falsy items without losing them if the next item \
          is `0`, `''`, `false`", () => {
        const stream = createStream([0, "", false]);

        expect(stream.peek()).toBe(0);
        expect(stream.peek()).toBe(0);
        expect(stream.consume()).toBe(0);

        expect(stream.peek()).toBe("");
        expect(stream.consume()).toBe("");

        expect(stream.peek()).toBe(false);
        expect(stream.consume()).toBe(false);
      });
    });

    describe(".reconsume()", () => {
      it("should be a no-op if called before any item has been \
          consumed", () => {
        const stream = createStream(["a", "b"]);

        stream.reconsume();
        expect(stream.peek()).toBe("a");
        expect(stream.consume()).toBe("a");
      });

      it("should be idempotent if called multiple times consecutively \
          without an intervening `.consume()`", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.consume()).toBe("a");
        stream.reconsume();
        stream.reconsume();

        expect(stream.lookahead(3)).toEqual(["a", "b", null]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.consume()).toBe(null);
      });

      it("should push back falsy items properly when reconsumed", () => {
        const stream = createStream([0, "", false]);

        for (const expected of [0, "", false]) {
          expect(stream.consume()).toBe(expected);
          stream.reconsume();
          expect(stream.peek()).toBe(expected);
          expect(stream.consume()).toBe(expected);
        }
      });

      it("should be a no-op and not duplicate items if called after `null` \
          was consumed", () => {
        const stream = createStream(["a"]);

        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe(null);

        stream.reconsume();
        expect(stream.lookahead(2)).toEqual([null]);
        expect(stream.consume()).toBe(null);
      });
    });
  });
}
