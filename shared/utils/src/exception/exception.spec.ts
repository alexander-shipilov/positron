import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import { Exception } from "./exception";

describe(`class ${Exception.name}<TName>`, () => {
  describe("new(name, message?)", () => {
    it("should create an `Error` instance with literal `name` and optional \
        `message`", () => {
      const err = new Exception("CustomException", "Something failed");

      expect(err).toBeInstanceOf(Error);
      expect(err).toBeInstanceOf(Exception);
      expect(err.name).toBe("CustomException");
      expect(err.message).toBe("Something failed");
      expectTypeOf(err.name).toEqualTypeOf<"CustomException">();
    });
  });
});
