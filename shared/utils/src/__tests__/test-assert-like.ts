import { expect, it, jest } from "@jest/globals";

import type { AssertMessage } from "../assert/assert-message";
import type { ErrorLike } from "../error/error-like";
import type { ErrorMessage } from "../error/error-message";
import type { Optional } from "../utility/optional";
import { AssertException } from "../assert/assert-exception";
import { error } from "../error/error";
import { debug } from "../utility/debug";
import { template } from "../utility/template";

/**
 * @internal
 */
export function testAssertLike<TValue>(
  assertLike: (value: TValue, message?: AssertMessage<TValue>) => unknown,
  message: string,
  value: TValue,
) {
  const ErrorClass = AssertException;

  class TestError extends Error {}
  const testMessage: ErrorMessage = "Test message";
  const testError: ErrorMessage = new TestError(testMessage);

  const err: Error = error(message, ErrorClass);

  const argNames = "value";
  const argValues = [value];

  const format = (name: string, message: Optional<string>) =>
    `new ${name}(${message ?? ""})`;

  it(
    template`
    should throw \`${0}\` if \`message\` is omitted
    `(format(ErrorClass.name, debug(err.message))),
    () => {
      expect(() => assertLike(value)).toThrow(err);
    },
  );

  it(
    template`
    should throw \`${0}\` if \`message\` is a string
    `(format(ErrorClass.name, "message")),
    () => {
      expect(() => assertLike(value, testMessage)).toThrow(
        error(testMessage, ErrorClass),
      );
    },
  );

  it(
    template`
    should throw \`${0}\` if \`message\` is a function which
    returns \`undefined\`
    `(format(ErrorClass.name, debug(message))),
    () => {
      const mock = jest.fn<(...args: unknown[]) => ErrorLike>();

      expect(() => assertLike(value, mock.mockReturnValue(undefined))) //
        .toThrow(error(message, ErrorClass));

      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock).toHaveBeenLastCalledWith(...argValues);
    },
  );

  it(
    template`
    should throw \`${0}\` if \`message\` is a function which
    returns a string
    `(format(ErrorClass.name, `message(${argNames})`)),
    () => {
      const mock = jest.fn<(...args: unknown[]) => ErrorLike>();

      expect(() => assertLike(value, mock.mockReturnValue(testMessage))) //
        .toThrow(error(testMessage, ErrorClass));

      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock).toHaveBeenLastCalledWith(...argValues);
    },
  );

  it(
    template`
    should throw \`message\` if \`message\` is an instance of \`Error\`
    `(),
    () => {
      expect(() => assertLike(value, testError)) //
        .toThrow(testError);
    },
  );

  it(
    template`
    should throw \`message(${0})\` if \`message\` is a function
    which returns an instance of error
    `(argNames),
    () => {
      const mock = jest.fn<(...args: unknown[]) => ErrorLike>();

      expect(() => assertLike(value, mock.mockReturnValue(testError))) //
        .toThrow(testError);

      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock).toHaveBeenLastCalledWith(...argValues);
    },
  );
}
