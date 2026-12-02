import { describe, expect, it } from "@jest/globals";

import { equalFixtures } from "../__fixtures__/equal.fixtures";
import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_EQUAL_MESSAGE, assertEqual } from "./assert-equal";

describe(`function ${assertEqual.name}(value, expected, message?)`, () => {
  it("should return `value` if `value` is equal (`===`) to `expected`", () => {
    equalFixtures.forEach(([value, expected]) => {
      expect(assertEqual(value, expected)).toBe(value);
      expect(assertEqual(expected, value)).toBe(expected);
    });
  });

  it("should throw if `value` is not equal (`===`) to `expected`", () => {
    for (let i = 0; i < equalFixtures.length; i++) {
      const [value] = equalFixtures[i];

      for (let j = i + 1; j < equalFixtures.length; j++) {
        const [expected] = equalFixtures[j];

        expect(() => assertEqual(value, expected)).toThrow();
        expect(() => assertEqual(expected, value)).toThrow();
      }
    }
  });

  testAssertLike(
    (value, message) => assertEqual(value, false, message),
    ASSERT_EQUAL_MESSAGE,
    true,
  );
});
