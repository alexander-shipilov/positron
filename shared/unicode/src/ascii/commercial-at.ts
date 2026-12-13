import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link CommercialAt} type represents `U+0040` COMMERCIAL AT
 * (`@`).
 *
 * @public
 */
export type CommercialAt = CodePoint<0x0040>;

/**
 * The {@link COMMERCIAL_AT} constant represents `U+0040` COMMERCIAL
 * AT (`@`).
 *
 * @public
 */
export const COMMERCIAL_AT: CommercialAt = 0x0040 as CommercialAt;
