import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link GraveAccent} type represents `U+0060` GRAVE ACCENT
 * (\`).
 *
 * @public
 */
export type GraveAccent = CodePoint<0x0060>;

/**
 * The {@link GRAVE_ACCENT} constant represents `U+0060` GRAVE
 * ACCENT (\`).
 *
 * @public
 */
export const GRAVE_ACCENT: GraveAccent = 0x0060 as GraveAccent;
