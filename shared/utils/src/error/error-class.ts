import type { Newable } from "../utility/newable";

import type { ErrorClassParams } from "./error-class-params";

/**
 * The {@link ErrorClass} type represents a non-abstract class that can be used
 * to create an `Error` instance.
 *
 * @public
 */
export type ErrorClass = Newable<Error, ErrorClassParams>;
