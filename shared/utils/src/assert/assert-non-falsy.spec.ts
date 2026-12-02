import { describe, expect, it } from "@jest/globals";

import {
  falsyFixtures,
  nonFalsyFixtures,
} from "../__fixtures__/falsy.fixtures";
import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_NON_FALSY_MESSAGE, assertNonFalsy } from "./assert-non-falsy";

describe(`function ${assertNonFalsy.name}(value, message?)`, () => {
  it("should return `value` if `value` is a non-falsy value", () => {
    nonFalsyFixtures.forEach((value) => {
      expect(assertNonFalsy(value)).toBe(value);
    });
  });

  it("should throw if `value` is a falsy value", () => {
    falsyFixtures.forEach((value) => {
      expect(() => assertNonFalsy(value)).toThrow();
    });
  });

  testAssertLike(assertNonFalsy, ASSERT_NON_FALSY_MESSAGE, false);
});
