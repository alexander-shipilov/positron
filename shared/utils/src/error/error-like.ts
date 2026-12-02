import type { Optional } from "@positron/types";

/**
 * The {@link ErrorLike} type represents a type which can be converted to the
 * error object.
 *
 * @public
 */
export type ErrorLike =
  | Error //
  | Optional<string>;
