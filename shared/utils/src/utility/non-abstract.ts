import type { Instantiable } from "./instantiable";
import type { Newable } from "./newable";

/**
 * The {@link NonAbstract} type constructs a concrete constructor signature
 * ({@link Newable}) preserving the instance and parameter types of the
 * passed `TInstantiable`.
 *
 * @example
 * ```ts
 * import type { NonAbstract } from "@positron/utils";
 *
 * abstract class Foo {
 *   public constructor(public value: number) {}
 * }
 *
 * export type ConcreteFoo = NonAbstract<typeof Foo>;
 * // new (value: number) => Foo
 * ```
 *
 * @typeParam TInstantiable - The abstract or concrete constructor type to
 * convert into a concrete constructor signature.
 *
 * @public
 */
export type NonAbstract<TInstantiable extends Instantiable> =
  TInstantiable extends Instantiable<infer TInstance, infer TArgs>
    ? Newable<TInstance, TArgs>
    : never;
