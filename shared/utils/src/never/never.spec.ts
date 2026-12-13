import { describe, expect } from "@jest/globals";

import { testErrorLike } from "../__tests__/test-error-like";

import { never, NEVER_MESSAGE } from "./never";
import { NeverException } from "./never-exception";

describe(`function ${never.name}(message?, ErrorClass?)`, () => {
  testErrorLike(never, {
    ErrorClass: NeverException,
    message: NEVER_MESSAGE,
    should: "throw",
    expect: (fn, expected) => {
      expect(() => fn()).toThrow(expected);
    },
  });
});
