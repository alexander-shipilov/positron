import type { LocalFontUnit } from "../local-font/local-font-unit";
import type { RootFontUnit } from "../root-font/root-font-unit";

/**
 * The {@link FontUnit} type represents font-relative lengths
 * that refer to the font metrics either of the element on which they are used
 * (for the local font-relative lengths) or of the root element (for the root
 * font-relative lengths).
 *
 * @public
 */
export type FontUnit = LocalFontUnit | RootFontUnit;
