import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link CircumflexAccent} type represents `U+005E` CIRCUMFLEX
 * ACCENT (`^`).
 *
 * @public
 */
export type CircumflexAccent = CodePoint<0x005e>;

/**
 * The {@link CIRCUMFLEX_ACCENT} constant represents `U+005E`
 * CIRCUMFLEX ACCENT (`^`).
 *
 * @public
 */
export const CIRCUMFLEX_ACCENT: CircumflexAccent = 0x005e as CircumflexAccent;
