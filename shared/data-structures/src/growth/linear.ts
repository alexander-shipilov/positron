import { assert, error, isFiniteNumber } from "@positron/utils";

import type { GrowthStrategy } from "./growth-strategy";

/**
 * The {@link isLinearGrowthStep} function determines whether `value` is a
 * finite number greater than or equal to `0`.
 *
 * @param value - The candidate additive step to check.
 *
 * @returns `true` if `value` is finite and `value >= 0`; otherwise, `false`.
 *
 * @internal
 */
function isLinearGrowthStep(value: number): boolean {
  return isFiniteNumber(value) && value >= 0;
}

/**
 * The {@link linear} function creates a {@link GrowthStrategy} that adds
 * `step` to `current` on each step.
 *
 * @param step - The additive increment applied on each step (`step >= 0`).
 *
 * @returns An additive {@link GrowthStrategy}.
 *
 * @throws `RangeError` If `step` is not a finite number greater than or
 * equal to `0`.
 *
 * @public
 */
export function linear(step: number): GrowthStrategy {
  assert(step, isLinearGrowthStep, () =>
    error("Linear growth step must be finite and >= 0", RangeError),
  );

  return (current) => current + step;
}
