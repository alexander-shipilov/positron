import type { CodePoint } from "@positron/unicode";

import type { DelimTokenKind } from "../token-kind/delim-token-kind";

import type { ValueToken } from "./value-token";

/**
 * The {@link DelimToken} type represents a CSS `<delim-token>` carrying a
 * single code point.
 *
 * @public
 */
export type DelimToken = ValueToken<DelimTokenKind, CodePoint>;
