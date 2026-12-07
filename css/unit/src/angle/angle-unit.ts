import type { DegUnit } from "./deg-unit";
import type { GradUnit } from "./grad-unit";
import type { RadUnit } from "./rad-unit";
import type { TurnUnit } from "./turn-unit";

/**
 * The {@link AngleUnit} type represents the `<angle>` units.
 *
 * @remarks
 * The `<angle>` unit is typically interpreted as a bearing angle, where
 * `0deg` is `"up"` or `"north"` on the screen, and larger angles are more
 * clockwise (so `90deg` is `"right"` or `"east"`).
 *
 * All `<angle>` units are compatible, and {@link DegUnit} is their
 * canonical unit.
 *
 * @public
 */
export type AngleUnit =
  | DegUnit //
  | GradUnit
  | RadUnit
  | TurnUnit;
