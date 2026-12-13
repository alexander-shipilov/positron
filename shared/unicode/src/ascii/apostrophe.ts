import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Apostrophe} type represents `U+0027` APOSTROPHE (`'`).
 *
 * @public
 */
export type Apostrophe = CodePoint<0x0027>;

/**
 * The {@link APOSTROPHE} constant represents `U+0027` APOSTROPHE
 * (`'`).
 *
 * @public
 */
export const APOSTROPHE: Apostrophe = 0x0027 as Apostrophe;
