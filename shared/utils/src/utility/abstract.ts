import type { Instantiable } from "./instantiable";

/**
 * The {@link Abstract} type constructs an abstract constructor signature
 * ({@link Instantiable}) preserving the instance and parameter types of the
 * passed `TInstantiable`.
 *
 * @example
 * ```ts
 * import type { Abstract } from "@positron/utils";
 *
 * class Foo {
 *   public constructor(public value: number) {}
 * }
 *
 * export type AbstractFoo = Abstract<typeof Foo>;
 * // abstract new (value: number) => Foo
 * ```
 *
 * @typeParam TInstantiable - The constructor type to convert into an
 * abstract constructor signature.
 *
 * @public
 */
export type Abstract<TInstantiable extends Instantiable> =
  TInstantiable extends Instantiable<infer TInstance, infer TArgs>
    ? Instantiable<TInstance, TArgs>
    : never;
