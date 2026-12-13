import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link InterlinearAnnotationSeparator} type represents `U+FFFA`
 * INTERLINEAR ANNOTATION SEPARATOR.
 *
 * @public
 */
export type InterlinearAnnotationSeparator = CodePoint<0xfffa>;

/**
 * The {@link INTERLINEAR_ANNOTATION_SEPARATOR} constant represents
 * `U+FFFA` INTERLINEAR ANNOTATION SEPARATOR.
 *
 * @public
 */
export const INTERLINEAR_ANNOTATION_SEPARATOR: InterlinearAnnotationSeparator =
  0xfffa as InterlinearAnnotationSeparator;
