import { assert, error, isFiniteNumber } from "@positron/utils";

import type { GrowthStrategy } from "./growth-strategy";

/**
 * The {@link isExponentialGrowthFactor} function determines whether `value` is
 * a finite number greater than or equal to `1`.
 *
 * @param value - The candidate multiplier to check.
 *
 * @returns `true` if `value` is finite and `value >= 1`; otherwise, `false`.
 *
 * @internal
 */
function isExponentialGrowthFactor(value: number): boolean {
  return isFiniteNumber(value) && value >= 1;
}

/**
 * The {@link exponential} function creates a {@link GrowthStrategy} that
 * multiplies `current` by `factor` on each step.
 *
 * @param factor - The multiplier applied on each step (`factor >= 1`).
 *
 * @returns A multiplicative {@link GrowthStrategy}.
 *
 * @throws `RangeError` If `factor` is not a finite number greater than or
 * equal to `1`.
 *
 * @public
 */
export function exponential(factor: number): GrowthStrategy {
  assert(factor, isExponentialGrowthFactor, () =>
    error("Exponential growth factor must be finite and >= 1", RangeError),
  );

  return (current) => current * factor;
}
