import type { TokenFactory } from "../token-factory/token-factory";

/**
 * The {@link TokenStreamOpts} interface defines configuration options for
 * constructing a {@link TokenStream}.
 *
 * @public
 */
export interface TokenStreamOpts {
  /**
   * The {@link TokenStreamOpts.factory} property specifies the
   * {@link TokenFactory} used to construct emitted CSS tokens.
   */
  readonly factory: TokenFactory;

  /**
   * The {@link TokenStreamOpts.unicodeRangesAllowed} optional property enables
   * tokenization of `<unicode-range-token>` values when `true`.
   */
  readonly unicodeRangesAllowed?: boolean;
}
