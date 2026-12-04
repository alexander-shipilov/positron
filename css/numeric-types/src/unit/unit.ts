import type { CssUnit } from "../@x/css-unit";

import type { NumberUnit } from "./number-unit";
import type { PercentUnit } from "./percent-unit";

/**
 * The {@link Unit} type represents all valid CSS Typed OM unit
 * identifiers, including standard {@link @positron/css-unit#Unit},
 * {@link NumberUnit}, and {@link PercentUnit}.
 *
 * @public
 */
export type Unit = CssUnit | NumberUnit | PercentUnit;
