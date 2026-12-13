import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link InterlinearAnnotationTerminator} type represents
 * `U+FFFB` INTERLINEAR ANNOTATION TERMINATOR.
 *
 * @public
 */
export type InterlinearAnnotationTerminator = CodePoint<0xfffb>;

/**
 * The {@link INTERLINEAR_ANNOTATION_TERMINATOR} constant represents
 * `U+FFFB` INTERLINEAR ANNOTATION TERMINATOR.
 *
 * @public
 */
export const INTERLINEAR_ANNOTATION_TERMINATOR: InterlinearAnnotationTerminator =
  0xfffb as InterlinearAnnotationTerminator;
