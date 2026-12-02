import { UNIT_TYPE } from "./unit-type";
import { UNIT_TYPES } from "./unit-types";

/**
 * The {@link UNIT_TYPES_NO_PERCENT} read-only variable lists all CSS Typed
 * OM base types excluding `"percent"`.
 *
 * @internal
 */
export const UNIT_TYPES_NO_PERCENT = UNIT_TYPES.filter(
  (baseType) => baseType !== UNIT_TYPE.PercentType,
);
