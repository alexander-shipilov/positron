import type { Any } from "../any/any";

/**
 * The {@link Newable} type represents a type of non-abstract objects that can
 * be created (instantiated).
 *
 * @typeParam TInstance - Type of created instance.
 *
 * @typeParam TArgs - Constructor parameters.
 *
 * @public
 */
export type Newable<TInstance = unknown, TArgs extends Any[] = never[]> = new (
  ...args: TArgs
) => TInstance;
