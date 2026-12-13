import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link QuotationMark} type represents `U+0022` QUOTATION MARK
 * (`"`).
 *
 * @public
 */
export type QuotationMark = CodePoint<0x0022>;

/**
 * The {@link QUOTATION_MARK} constant represents `U+0022` QUOTATION
 * MARK (`"`).
 *
 * @public
 */
export const QUOTATION_MARK: QuotationMark = 0x0022 as QuotationMark;
