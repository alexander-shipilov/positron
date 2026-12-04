import type { Callable } from "./callable";

/**
 * The {@link CallableOverloads} type decomposes an overloaded callable
 * signature `TCallable` into a union of individual {@link Callable}
 * signatures (up to 10 overloads).
 *
 * @remarks
 * Recent versions of TypeScript match any function against a generic
 * 10-overload type.
 *
 * @typeParam TCallable - The callable type to extract overload signatures from.
 *
 * @public
 */
export type CallableOverloads<TCallable extends Callable> = TCallable extends {
  (...args: infer A0): infer R0;
  (...args: infer A1): infer R1;
  (...args: infer A2): infer R2;
  (...args: infer A3): infer R3;
  (...args: infer A4): infer R4;
  (...args: infer A5): infer R5;
  (...args: infer A6): infer R6;
  (...args: infer A7): infer R7;
  (...args: infer A8): infer R8;
  (...args: infer A9): infer R9;
}
  ? | Callable<R0, A0>
    | Callable<R1, A1>
    | Callable<R2, A2>
    | Callable<R3, A3>
    | Callable<R4, A4>
    | Callable<R5, A5>
    | Callable<R6, A6>
    | Callable<R7, A7>
    | Callable<R8, A8>
    | Callable<R9, A9>
  : never;
