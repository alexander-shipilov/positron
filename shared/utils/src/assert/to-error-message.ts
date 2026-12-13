import { isFunction } from "../function/is-function";

import type { AssertMessage } from "./assert-message";
import { ASSERT_MESSAGE } from "./assert";

/**
 * @internal
 */
export function toErrorMessage<TValue = undefined>(
  value: TValue,
  message: AssertMessage<TValue>,
  defaultMessage: string = ASSERT_MESSAGE,
) {
  return (isFunction(message) ? message(value) : message) ?? defaultMessage;
}
