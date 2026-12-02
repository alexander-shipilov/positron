import type { SerializeMathOpts } from "./serialize-math-opts";
import type { SerializeUnitOpts } from "./serialize-unit-opts";

/**
 * The {@link SerializeOpts} interface combines serialization
 * options for both {@link @positron/css-numeric-types#UnitValue} and
 * {@link @positron/css-numeric-types#MathValue} instances.
 *
 * @public
 */
export interface SerializeOpts extends SerializeMathOpts, SerializeUnitOpts {}
