import { describe, expect, it } from "@jest/globals";

import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic-stream";
import { testStream } from "./test-stream";

describe(`class ${GenericStream.name}`, () => {
  testStream(
    (items) => new GenericStream(createNext(items)),
    (count) => Array.from({ length: count }, (_, index) => index),
  );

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

    it("should not call `next` again if called after `null` was \
        consumed", () => {
      const next = createNext(["a"]);
      const stream = new GenericStream(next);

      expect(stream.consume()).toBe("a");
      expect(stream.consume()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);

      expect(stream.lookahead(2)).toEqual([null]);
      expect(stream.consume()).toBeNull();
      expect(next).toHaveBeenCalledTimes(2);
    });
  });

  describe(".peek(nth?)", () => {
    it("should reuse cached items across `.peek(nth)` calls without calling \
        `next` redundantly", () => {
      const next = createNext(["a", "b", "c"]);
      const stream = new GenericStream(next);

      expect(stream.peek(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);

      expect(stream.peek(0)).toBe("a");
      expect(stream.peek(1)).toBe("b");
      expect(stream.peek(2)).toBe("c");
      expect(next).toHaveBeenCalledTimes(3);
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
