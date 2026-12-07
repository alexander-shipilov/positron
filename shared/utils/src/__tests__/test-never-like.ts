import { expect, it, jest } from "@jest/globals";

import type { ErrorClass } from "../error/error-class";
import type { ErrorLike } from "../error/error-like";
import type { ErrorMessage } from "../error/error-message";
import type { Optional } from "../utility/optional";
import { error } from "../error/error";
import { debug } from "../utility/debug";
import { template } from "../utility/template";

type ArgNames<TArgs extends readonly unknown[]> = TArgs extends readonly [
  infer First,
  ...infer Tail extends readonly unknown[],
]
  ? [[string, First], ...ArgNames<Tail>]
  : [];

/**
 * @internal
 */
export function testNeverLike<TArgs extends unknown[] = []>(
  neverLike: (message?: ErrorMessage<TArgs>) => unknown,
  ErrorClass: ErrorClass,
  message: string,
  ...args: ArgNames<NoInfer<TArgs>>
) {
  class TestError extends Error {}
  const testMessage: ErrorMessage = "Test message";
  const testError: ErrorMessage = new TestError(testMessage);

  const err: Error = error(message, ErrorClass);

  const argNames = args.map((arg) => arg[0]).join(", ");
  const argValues = args.map((arg) => arg[1]);

  const format = (name: string, message: Optional<string>) =>
    `new ${name}(${message ?? ""})`;

  it(
    template`
    should throw \`${0}\` if \`message\` is omitted`(
      format(ErrorClass.name, debug(err.message)),
    ),
    () => {
      expect(() => neverLike()).toThrow(err);
    },
  );

  it(
    template`
    should throw \`${0}\` if \`message\` is a string`(
      format(ErrorClass.name, "message"),
    ),
    () => {
      expect(() => neverLike(testMessage)).toThrow(
        error(testMessage, ErrorClass),
      );
    },
  );

  it(
    template`
    should throw \`${0}\` if \`message\` is a function which returns
    a string or \`undefined\``(format(ErrorClass.name, `message(${argNames})`)),
    () => {
      const mock = jest.fn<(...args: unknown[]) => ErrorLike>();

      expect(() => neverLike(mock.mockReturnValue(undefined))) //
        .toThrow(error(undefined, ErrorClass));

      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock).toHaveBeenLastCalledWith(...argValues);

      expect(() => neverLike(mock.mockReturnValue(testMessage))) //
        .toThrow(error(testMessage, ErrorClass));

      expect(mock).toHaveBeenCalledTimes(2);
      expect(mock).toHaveBeenLastCalledWith(...argValues);
    },
  );

  it(
    template`
    should throw \`message\` if \`message\` is an instance of \`Error\``(),
    () => {
      expect(() => neverLike(testError)) //
        .toThrow(testError);
    },
  );

  it(
    template`
    should throw \`message(${0})\` if \`message\` is a function
    which returns an instance of error`(argNames),
    () => {
      const mock = jest.fn<(...args: unknown[]) => ErrorLike>();

      expect(() => neverLike(mock.mockReturnValue(testError))) //
        .toThrow(testError);

      expect(mock).toHaveBeenCalledTimes(1);
      expect(mock).toHaveBeenLastCalledWith(...argValues);
    },
  );
}
