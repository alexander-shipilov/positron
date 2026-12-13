import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Semicolon} type represents `U+003B` SEMICOLON (`;`).
 *
 * @public
 */
export type Semicolon = CodePoint<0x003b>;

/**
 * The {@link SEMICOLON} constant represents `U+003B` SEMICOLON
 * (`;`).
 *
 * @public
 */
export const SEMICOLON: Semicolon = 0x003b as Semicolon;
