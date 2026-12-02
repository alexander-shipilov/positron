import type { AssertMessage } from "../assert/assert-message";
import { AssertException } from "../assert/assert-exception";

import { testNeverLike } from "./test-never-like";

/**
 * @internal
 */
export function testAssertLike<TValue>(
  assertLike: (value: TValue, message?: AssertMessage<TValue>) => unknown,
  message: string,
  value: TValue,
) {
  testNeverLike(
    (message: AssertMessage<TValue>) => assertLike(value, message),
    AssertException,
    message,
    ["value", value],
  );
}
