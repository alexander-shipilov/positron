import { describe, expect } from "@jest/globals";

import { testErrorLike } from "../__tests__/test-error-like";

import { error } from "./error";

describe(`function ${error.name}(message?, ErrorClass?)`, () => {
  testErrorLike(error, {
    ErrorClass: Error,
    should: "return",
    expect: (fn, expected) => {
      expect(fn()).toEqual(expected);
    },
  });
});
