import { describe, expect, it } from "@jest/globals";

import { createNext } from "../__fixtures__/stream.fixtures";
import { testStream } from "../test-stream";

import { GenericStream } from "./generic-stream";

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
  });
});
