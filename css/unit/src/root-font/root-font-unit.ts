import type { RcapUnit } from "./rcap-unit";
import type { RchUnit } from "./rch-unit";
import type { RemUnit } from "./rem-unit";
import type { RexUnit } from "./rex-unit";
import type { RicUnit } from "./ric-unit";
import type { RlhUnit } from "./rlh-unit";

/**
 * The {@link RootFontUnit} type represents the root font-relative
 * lengths, which refer to the font metrics of the root element.
 *
 * @public
 */
export type RootFontUnit =
  RcapUnit | RchUnit | RemUnit | RexUnit | RicUnit | RlhUnit;
