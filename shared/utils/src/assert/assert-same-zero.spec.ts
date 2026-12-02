import { describe, expect, it } from "@jest/globals";

import { sameZeroFixtures } from "../__fixtures__/same-zero.fixtures";
import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_SAME_ZERO_MESSAGE, assertSameZero } from "./assert-same-zero";

describe(`function ${assertSameZero.name}(value, expected, message?)`, () => {
  it("should return `value` if `value` is equal (`same-value-zero`) as `expected`", () => {
    sameZeroFixtures.forEach(([value, expected]) => {
      expect(assertSameZero(value, expected)).toBe(value);
      expect(assertSameZero(expected, value)).toBe(expected);
    });
  });

  it("should throw if `value` is not equal (`same-value-zero`) as `expected`", () => {
    for (let i = 0; i < sameZeroFixtures.length; i++) {
      const [value] = sameZeroFixtures[i];

      for (let j = i + 1; j < sameZeroFixtures.length; j++) {
        const [expected] = sameZeroFixtures[j];

        expect(() => assertSameZero(value, expected)).toThrow();
        expect(() => assertSameZero(expected, value)).toThrow();
      }
    }
  });

  testAssertLike(
    (value, message) => assertSameZero(value, true, message),
    ASSERT_SAME_ZERO_MESSAGE,
    false,
  );
});
