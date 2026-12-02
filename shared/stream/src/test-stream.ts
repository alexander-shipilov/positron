import { describe, expect, it } from "@jest/globals";

import type { TestStreamFactory } from "./test-stream-factory";
import { STREAM_END } from "./stream-end";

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
      it("should return items sequentially and return `STREAM_END` once \
          the end of the stream is reached", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.consume()).toBe("c");
        expect(stream.consume()).toBe(STREAM_END);
        expect(stream.consume()).toBe(STREAM_END);
      });

      it("should return `STREAM_END` immediately if the stream is \
          empty", () => {
        const stream = createStream([]);

        expect(stream.consume()).toBe(STREAM_END);
        expect(stream.consume()).toBe(STREAM_END);
      });

      it("should return falsy and nullish items without losing them if \
          the item is `0`, `''`, `false`, `null`, or `undefined`", () => {
        const stream = createStream([0, "", false, null, undefined]);

        expect(stream.consume()).toBe(0);
        expect(stream.consume()).toBe("");
        expect(stream.consume()).toBe(false);
        expect(stream.consume()).toBeNull();
        expect(stream.consume()).toBeUndefined();
        expect(stream.consume()).toBe(STREAM_END);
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

      it("should return all remaining items with `STREAM_END` at the end \
          if `count` exceeds the number of remaining items", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(5)).toEqual(["a", "b", STREAM_END]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.lookahead(5)).toEqual([STREAM_END]);
      });

      it("should return `[STREAM_END]` if the stream is empty and `count` is \
          at least `1`", () => {
        const stream = createStream([]);

        expect(stream.lookahead()).toEqual([STREAM_END]);
        expect(stream.lookahead(3)).toEqual([STREAM_END]);
      });

      it("should read all remaining items up to `STREAM_END` if `count` is \
          `Infinity`", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.lookahead(Number.POSITIVE_INFINITY)).toEqual([
          "a",
          "b",
          STREAM_END,
        ]);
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

      it("should return an empty array if `count` is `NaN` even after \
          `STREAM_END` has been reached", () => {
        const stream = createStream(["a"]);

        expect(stream.lookahead(Number.NaN)).toEqual([]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe(STREAM_END);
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

        expect(stream.lookahead(4)).toEqual(["a", "b", "c", STREAM_END]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
      });
    });

    describe(".peek()", () => {
      it("should return the immediate next item without advancing the \
          cursor if the stream has unconsumed items", () => {
        const stream = createStream(["a", "b"]);

        expect(stream.peek()).toBe("a");
        expect(stream.peek()).toBe("a");

        expect(stream.consume()).toBe("a");
        expect(stream.peek()).toBe("b");
        expect(stream.consume()).toBe("b");
        expect(stream.peek()).toBe(STREAM_END);
      });

      it("should return `STREAM_END` if the stream is empty", () => {
        const stream = createStream([]);

        expect(stream.peek()).toBe(STREAM_END);
        expect(stream.consume()).toBe(STREAM_END);
      });

      it("should return falsy and nullish items without losing them if \
          the next item is `0`, `''`, `false`, `null`, or `undefined`", () => {
        const stream = createStream([0, "", false, null, undefined]);

        expect(stream.peek()).toBe(0);
        expect(stream.peek()).toBe(0);
        expect(stream.consume()).toBe(0);

        expect(stream.peek()).toBe("");
        expect(stream.consume()).toBe("");

        expect(stream.peek()).toBe(false);
        expect(stream.consume()).toBe(false);

        expect(stream.peek()).toBeNull();
        expect(stream.consume()).toBeNull();

        expect(stream.peek()).toBeUndefined();
        expect(stream.consume()).toBeUndefined();
      });

      it("should return the reconsumed item if `.reconsume()` was called \
          beforehand", () => {
        const stream = createStream(["a", "b", "c"]);

        expect(stream.consume()).toBe("a");
        expect(stream.peek()).toBe("b");

        stream.reconsume();
        expect(stream.peek()).toBe("a");
        expect(stream.consume()).toBe("a");
        expect(stream.peek()).toBe("b");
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

        expect(stream.lookahead(3)).toEqual(["a", "b", STREAM_END]);
        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe("b");
        expect(stream.consume()).toBe(STREAM_END);
      });

      it("should push back falsy and nullish items properly when \
          reconsumed", () => {
        const stream = createStream([0, "", false, null, undefined]);

        for (const expected of [0, "", false, null, undefined]) {
          expect(stream.consume()).toBe(expected);
          stream.reconsume();
          expect(stream.peek()).toBe(expected);
          expect(stream.consume()).toBe(expected);
        }
      });

      it("should be a no-op and not duplicate items if called after \
          `STREAM_END` was consumed", () => {
        const stream = createStream(["a"]);

        expect(stream.consume()).toBe("a");
        expect(stream.consume()).toBe(STREAM_END);

        stream.reconsume();
        expect(stream.lookahead(2)).toEqual([STREAM_END]);
        expect(stream.consume()).toBe(STREAM_END);
      });
    });
  });
}
