import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link FormFeed} type represents `U+000C` FORM FEED (`\f`).
 *
 * @public
 */
export type FormFeed = CodePoint<0x000c>;

/**
 * The {@link FORM_FEED} constant represents `U+000C` FORM FEED
 * (`\f`).
 *
 * @public
 */
export const FORM_FEED: FormFeed = 0x000c as FormFeed;
