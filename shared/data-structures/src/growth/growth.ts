import { isFiniteNumber, never } from "@positron/utils";

import type { GrowthStrategy } from "./growth-strategy";

/**
 * The {@link assertGrowthStrategyNext} function verifies that `next` is a
 * finite number greater than or equal to `current` and returns it.
 *
 * @param current - The previous value in the sequence.
 *
 * @param next - The candidate next value returned by the strategy.
 *
 * @returns The validated `next` value.
 *
 * @throws `RangeError` If `next` is not finite or is less than `current`.
 *
 * @internal
 */
function assertGrowthStrategyNext(current: number, next: number): number {
  return isFiniteNumber(next) && next >= current
    ? next
    : never(
        "Growth strategy must produce a finite non-decreasing value",
        RangeError,
      );
}

/**
 * The {@link growth} function wraps a {@link GrowthStrategy} and verifies on
 * every step that the produced value is finite and greater than or equal to
 * `current`.
 *
 * @param strategy - The step generator defining the non-decreasing sequence.
 *
 * @returns A validated non-decreasing {@link GrowthStrategy}.
 *
 * @throws `RangeError` If a generated value is not finite or is less than
 * `current`.
 *
 * @public
 */
export function growth(strategy: GrowthStrategy): GrowthStrategy {
  return (current) => assertGrowthStrategyNext(current, strategy(current));
}
