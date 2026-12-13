import { it, jest } from "@jest/globals";

import type { ErrorClass } from "../error/error-class";
import type { ErrorLike } from "../error/error-like";
import type { ErrorMessage } from "../error/error-message";
import type { Optional } from "../utility/optional";
import { debug } from "../utility/debug";
import { template } from "../utility/template";

interface TestErrorLikeOptions<TReturn> {
  /**
   * Default error class
   */
  ErrorClass: ErrorClass;

  /**
   * Default error message
   */
  message?: string;

  /**
   * String describes that function should do: return / throw
   */
  should: string;

  /**
   * Test assertion
   */
  expect: (actual: () => TReturn, expected: Error) => void;
}

export function testErrorLike<TReturn>(
  errorLike: (message?: ErrorMessage, ErrorClass?: ErrorClass) => TReturn,
  opts: TestErrorLikeOptions<TReturn>,
) {
  const { ErrorClass, expect, message, should } = opts;

  class TestError extends Error {}

  const messageFn = jest.fn<() => ErrorLike>();
  const messageString: ErrorMessage = "Test message";
  const messageError: ErrorMessage = new TestError(messageString);

  const format = (name: string, message: Optional<string>) =>
    `new ${name}(${message ?? ""})`;

  it(
    template`
    should ${0} \`${1}\` if \`message\` and \`ErrorClass\` is omitted
    `(should, format(ErrorClass.name, debug(message))),
    () => {
      expect(() => errorLike(), new ErrorClass(message));
    },
  );

  it(
    template`
    should ${0} \`${1}\` if \`message\` is a string
    `(should, format(ErrorClass.name, "message")),
    () => {
      expect(() => errorLike(messageString), new ErrorClass(messageString));
    },
  );

  it(
    template`
    should ${0} \`${1}\` if \`message\` is a function which returns a string 
    or \`undefined\`
    `(should, format(ErrorClass.name, "message()")),
    () => {
      expect(
        () => errorLike(messageFn.mockReturnValue(undefined)),
        new ErrorClass(undefined),
      );
      expect(
        () => errorLike(messageFn.mockReturnValue(messageString)),
        new ErrorClass(messageString),
      );
    },
  );

  it(
    template`
    should ${0} \`${1}\` if \`message\` is \`undefined\` and \`ErrorClass\`
    passed
    `(should, format("ErrorClass", debug(message))),
    () => {
      expect(() => errorLike(message, TestError), new TestError(message));
    },
  );

  it(
    template`
    should ${0} \`${1}\`, if \`message\` is a string and \`ErrorClass\` passed
    `(should, format("ErrorClass", "message")),
    () => {
      expect(
        () => errorLike(messageString, TestError),
        new TestError(messageString),
      );
    },
  );

  it(
    template`
    should ${0} \`${1}\` if \`ErrorClass\` passed and \`message\` is a function
    which returns a string or \`undefined\`
    `(should, format("ErrorClass", "message()")),
    () => {
      expect(
        () => errorLike(messageFn.mockReturnValue(undefined), TestError),
        new TestError(undefined),
      );
      expect(
        () => errorLike(messageFn.mockReturnValue(messageString), TestError),
        new TestError(messageString),
      );
    },
  );

  it(
    template`
    should ${0} \`message\` if \`message\` is an instance of \`Error\`
    `(should),
    () => {
      expect(() => errorLike(messageError), messageError);
    },
  );

  it(
    template`
    should ${0} \`message()\` if \`message\` is a function which returns an
    instance of error
    `(should),
    () => {
      expect(
        () => errorLike(messageFn.mockReturnValue(messageError)),
        messageError,
      );
    },
  );
}
