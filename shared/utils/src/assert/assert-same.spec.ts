import { describe, expect, it } from "@jest/globals";

import { sameFixtures } from "../__fixtures__/same.fixtures";
import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_SAME_MESSAGE, assertSame } from "./assert-same";

describe(`function ${assertSame.name}(value, expected, message?)`, () => {
  it("should return `value` if `value` is equal (`same-value`) as `expected`", () => {
    sameFixtures.forEach(([value, expected]) => {
      expect(assertSame(value, expected)).toBe(value);
      expect(assertSame(expected, value)).toBe(expected);
    });
  });

  it("should throw if `value` is not equal (`same-value`) as `expected`", () => {
    for (let i = 0; i < sameFixtures.length; i++) {
      const [value] = sameFixtures[i];

      for (let j = i + 1; j < sameFixtures.length; j++) {
        const [expected] = sameFixtures[j];

        expect(() => assertSame(value, expected)).toThrow();
        expect(() => assertSame(expected, value)).toThrow();
      }
    }
  });

  testAssertLike(
    (value, message) => assertSame(value, true, message),
    ASSERT_SAME_MESSAGE,
    false,
  );
});
