import { UNIT_TYPE } from "./unit-type";

/**
 * The {@link UNIT_TYPES} read-only variable defines the canonical
 * ordering of CSS Typed OM base types.
 *
 * @remarks
 * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-type}
 *
 * The base types are `"length"`, `"angle"`, `"time"`, `"frequency"`,
 * `"resolution"`, `"flex"`, and `"percent"`. The ordering of a type's
 * entries always matches this base type ordering.
 *
 * @internal
 */
export const UNIT_TYPES = [
  UNIT_TYPE.LengthType,
  UNIT_TYPE.AngleType,
  UNIT_TYPE.TimeType,
  UNIT_TYPE.FrequencyType,
  UNIT_TYPE.ResolutionType,
  UNIT_TYPE.FlexType,
  UNIT_TYPE.PercentType,
] as const;
