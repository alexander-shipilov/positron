import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link QuestionMark} type represents `U+003F` QUESTION MARK
 * (`?`).
 *
 * @public
 */
export type QuestionMark = CodePoint<0x003f>;

/**
 * The {@link QUESTION_MARK} constant represents `U+003F` QUESTION
 * MARK (`?`).
 *
 * @public
 */
export const QUESTION_MARK: QuestionMark = 0x003f as QuestionMark;
