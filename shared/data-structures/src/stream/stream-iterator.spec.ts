import { describe, expect, it } from "@jest/globals";

import { createNext } from "./__fixtures__/stream.fixtures";
import { GenericStream } from "./generic/generic-stream";
import { StreamIterator } from "./stream-iterator";

describe("class StreamIterator<TItem>", () => {
  describe("new(stream)", () => {
    it("should create a `StreamIterator` instance bound to `stream`", () => {
      const stream = new GenericStream(createNext([]));
      const iterator = new StreamIterator(stream);

      expect(iterator).toBeInstanceOf(StreamIterator);
    });
  });

  describe(".next()", () => {
    it("should return `{ done: false, value: [item, index] }` for each item \
        and `{ done: true, value: null }` at EOF", () => {
      const stream = new GenericStream(createNext(["a", "b"]));
      const iterator = new StreamIterator(stream);

      expect(iterator.next()).toEqual({ done: false, value: ["a", 0] });
      expect(iterator.next()).toEqual({ done: false, value: ["b", 1] });
      expect(iterator.next()).toEqual({ done: true, value: null });
      expect(iterator.next()).toEqual({ done: true, value: null });
    });

    it("should return `{ done: true, value: null }` immediately if \
        `stream` is empty", () => {
      const stream = new GenericStream(createNext([]));
      const iterator = new StreamIterator(stream);

      expect(iterator.next()).toEqual({ done: true, value: null });
    });
  });
});
