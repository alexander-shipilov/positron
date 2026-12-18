import { describe, expect, it } from "@jest/globals";

import type { Nullish } from "@positron/utils";
import { isNull } from "@positron/utils";

import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic-stream";
import { StreamIterator } from "./stream-iterator";

describe("class StreamIterator<TItem, TEnd>", () => {
  describe("new(stream)", () => {
    it("should create a `StreamIterator` instance bound to `stream`", () => {
      const stream = new GenericStream<Nullish<string>, null>(
        createNext([], null),
        isNull,
      );
      const iterator = new StreamIterator(stream);

      expect(iterator).toBeInstanceOf(StreamIterator);
    });
  });

  describe(".next()", () => {
    it("should return `{ done: false, value: [item, index] }` for items and \
        `{ done: true, value: [end, index] }` at the end", () => {
      const stream = new GenericStream<Nullish<string>, null>(
        createNext(["a", "b"], null),
        isNull,
      );
      const iterator = new StreamIterator(stream);

      expect(iterator.next()).toEqual({ done: false, value: ["a", 0] });
      expect(iterator.next()).toEqual({ done: false, value: ["b", 1] });
      expect(iterator.next()).toEqual({ done: true, value: [null, 2] });
      expect(iterator.next()).toEqual({ done: true, value: [null, 2] });
    });

    it("should return `{ done: true, value: [end, 0] }` immediately if \
        `stream` has only `end`", () => {
      const stream = new GenericStream<Nullish<string>, null>(
        createNext([], null),
        isNull,
      );
      const iterator = new StreamIterator(stream);

      expect(iterator.next()).toEqual({ done: true, value: [null, 0] });
    });
  });
});
