import type { Newable } from "./newable";

/**
 * The {@link NewableOverloads} type decomposes an overloaded constructor
 * signature `TNewable` into a union of individual {@link Newable}
 * signatures (up to 10 overloads).
 *
 * @remarks
 * Recent versions of TypeScript matches any function against a generic
 * Recent versions of TypeScript match any function against a generic
 * 10-overload type.
 *
 * @typeParam TNewable - The constructor type to extract overload signatures
 * from.
 *
 * @public
 */
export type NewableOverloads<TNewable extends Newable> = TNewable extends {
  new (...args: infer A0): infer R0;
  new (...args: infer A1): infer R1;
  new (...args: infer A2): infer R2;
  new (...args: infer A3): infer R3;
  new (...args: infer A4): infer R4;
  new (...args: infer A5): infer R5;
  new (...args: infer A6): infer R6;
  new (...args: infer A7): infer R7;
  new (...args: infer A8): infer R8;
  new (...args: infer A9): infer R9;
}
  ? | Newable<R0, A0>
    | Newable<R1, A1>
    | Newable<R2, A2>
    | Newable<R3, A3>
    | Newable<R4, A4>
    | Newable<R5, A5>
    | Newable<R6, A6>
    | Newable<R7, A7>
    | Newable<R8, A8>
    | Newable<R9, A9>
  : never;
