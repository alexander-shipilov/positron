import type { CodePoint } from "@positron/unicode";

import type { TokenKindDelim } from "../token-kind/token-kind-delim";

import type { ValueToken } from "./value-token";

/**
 * The {@link DelimToken} type represents a CSS `<delim-token>` carrying a
 * single {@link @positron/unicode#CodePoint}.
 *
 * @public
 */
export type DelimToken = ValueToken<TokenKindDelim, CodePoint>;
