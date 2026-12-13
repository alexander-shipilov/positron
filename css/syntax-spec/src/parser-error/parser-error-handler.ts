import type { ParserError } from "./parser-error";

/**
 * The {@link ParserErrorHandler} type represents a callback invoked when a
 * recoverable syntax error occurs during tokenization or parsing.
 *
 * @param error - The {@link ParserError} describing the syntax violation and
 * its source location.
 *
 * @public
 */
export type ParserErrorHandler = (error: ParserError) => void;
