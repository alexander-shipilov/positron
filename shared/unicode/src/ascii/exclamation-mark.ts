import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link ExclamationMark} type represents `U+0021` EXCLAMATION
 * MARK (`!`).
 *
 * @public
 */
export type ExclamationMark = CodePoint<0x0021>;

/**
 * The {@link EXCLAMATION_MARK} constant represents `U+0021`
 * EXCLAMATION MARK (`!`).
 *
 * @public
 */
export const EXCLAMATION_MARK: ExclamationMark = 0x0021 as ExclamationMark;
