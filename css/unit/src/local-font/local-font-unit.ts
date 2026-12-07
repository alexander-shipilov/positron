import type { CapUnit } from "./cap-unit";
import type { ChUnit } from "./ch-unit";
import type { EmUnit } from "./em-unit";
import type { ExUnit } from "./ex-unit";
import type { IcUnit } from "./ic-unit";
import type { LhUnit } from "./lh-unit";

/**
 * The {@link LocalFontUnit} type represents the union of units
 * based on the local font-relative lengths, which refer to the font metrics of
 * the element on which they are used.
 *
 * @public
 */
export type LocalFontUnit =
  CapUnit | ChUnit | EmUnit | ExUnit | IcUnit | LhUnit;
