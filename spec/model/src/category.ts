import type { Callable } from "./categories/callable/callable";
import type { CallableOverloads } from "./categories/callable/callable-overloads";
import type { Reference } from "./categories/reference/reference";
import type { Typed } from "./categories/typed/typed";

/**
 * The {@link Category} type represents the discriminated union of all
 * structural entity categories.
 *
 * @public
 */
export type Category = Callable | CallableOverloads | Reference | Typed;
