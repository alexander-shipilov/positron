import { describe, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { ErrorClass } from "./error-class";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
declare abstract class AbstractError extends Error {}

describe("type ErrorClass", () => {
  it("should match built-in `Error` constructors", () => {
    expectTypeOf<typeof Error>().toExtend<ErrorClass>();
    expectTypeOf<typeof TypeError>().toExtend<ErrorClass>();
    expectTypeOf<typeof RangeError>().toExtend<ErrorClass>();
    expectTypeOf<typeof SyntaxError>().toExtend<ErrorClass>();
  });

  it("should not match abstract error classes", () => {
    expectTypeOf<typeof AbstractError>().not.toExtend<ErrorClass>();
  });
});
