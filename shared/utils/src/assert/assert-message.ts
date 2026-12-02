import type { ErrorMessage } from "../error/error-message";

/**
 * The {@link AssertMessage} type represents an error message accepted by
 * the `assert` functions.
 *
 * @public
 */
export type AssertMessage<TValue = unknown> = ErrorMessage<[TValue]>;
