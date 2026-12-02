import { describe, expect, it } from "@jest/globals";

import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic-stream";
import { STREAM_END } from "./stream-end";
import { testStream } from "./test-stream";

describe(`class ${GenericStream.name}`, () => {
  testStream((items) => new GenericStream(createNext(items)));

  describe(".consume()", () => {
    it("should not call `next` again if called repeatedly after \
        `STREAM_END`", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.consume()).toBe("a");
      expect(stream.consume()).toBe(STREAM_END);
      expect(next).toHaveBeenCalledTimes(2);

      expect(stream.consume()).toBe(STREAM_END);
      expect(stream.consume()).toBe(STREAM_END);
      expect(next).toHaveBeenCalledTimes(2);
    });

    it("should consume pre-fetched items from cache without calling \
        `next` again", () => {
      const next = createNext(["a", "b", "c"]);
      const stream = new GenericStream(next);

      expect(stream.lookahead(3)).toEqual(["a", "b", "c"]);
      expect(next).toHaveBeenCalledTimes(3);

      expect(stream.consume()).toBe("a");
      expect(stream.consume()).toBe("b");
      expect(stream.consume()).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);
    });
  });

  describe(".lookahead(count?)", () => {
    it("should reuse cached items and not call `next` redundantly across \
        repeated `.lookahead()` calls", () => {
      const next = createNext(["a", "b", "c", "d"]);
      const stream = new GenericStream(next);

      expect(stream.lookahead(3)).toEqual(["a", "b", "c"]);
      expect(stream.lookahead(2)).toEqual(["a", "b"]);
      expect(stream.lookahead(3)).toEqual(["a", "b", "c"]);
      expect(next).toHaveBeenCalledTimes(3);

      expect(stream.consume()).toBe("a");
      expect(stream.lookahead(3)).toEqual(["b", "c", "d"]);
      expect(next).toHaveBeenCalledTimes(4);
    });

    it("should not call `next` if `count` is less than `1` or `NaN`", () => {
      const next = createNext(["a", "b"]);
      const stream = new GenericStream(next);

      expect(stream.lookahead(0)).toEqual([]);
      expect(stream.lookahead(-3)).toEqual([]);
      expect(stream.lookahead(Number.NaN)).toEqual([]);
      expect(next).not.toHaveBeenCalled();
    });

    it("should not call `next` again if called after `STREAM_END` was \
        consumed", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.consume()).toBe("a");
      expect(stream.consume()).toBe(STREAM_END);
      expect(next).toHaveBeenCalledTimes(2);

      expect(stream.lookahead(2)).toEqual([STREAM_END]);
      expect(stream.consume()).toBe(STREAM_END);
      expect(next).toHaveBeenCalledTimes(2);
    });
  });

  describe(".peek()", () => {
    it("should not call `next` redundantly on repeated `.peek()` calls or \
        after `STREAM_END`", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.peek()).toBe("a");
      expect(stream.peek()).toBe("a");
      expect(next).toHaveBeenCalledTimes(1);

      expect(stream.consume()).toBe("a");
      expect(stream.peek()).toBe(STREAM_END);
      expect(stream.peek()).toBe(STREAM_END);
      expect(next).toHaveBeenCalledTimes(2);
    });
  });

  describe(".reconsume()", () => {
    it("should not call `next` again when re-consuming a pushed-back \
        item", () => {
      const next = createNext(["a", "b"]);
      const stream = new GenericStream(next);

      expect(stream.consume()).toBe("a");
      expect(next).toHaveBeenCalledTimes(1);

      stream.reconsume();
      expect(stream.peek()).toBe("a");
      expect(stream.consume()).toBe("a");
    });
  });
});
