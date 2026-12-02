import type { CssUnit } from "../@x/css-types";

import type { NumberUnit } from "./number-unit";
import type { PercentUnit } from "./percent-unit";

/**
 * The {@link Unit} type represents all valid CSS Typed OM unit
 * identifiers, including standard {@link @positron/css-types#Unit},
 * {@link NumberUnit}, and {@link PercentUnit}.
 *
 * @public
 */
export type Unit = CssUnit | NumberUnit | PercentUnit;
