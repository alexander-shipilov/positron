import type { ErrorLike } from "../error/error-like";
import type { Callable } from "../utility/callable";

/**
 * The {@link AssertMessage} type represents an error message accepted by
 * the `assert` functions.
 *
 * @public
 */
export type AssertMessage<TValue = unknown> =
  Callable<ErrorLike, [value: TValue]> | ErrorLike;
