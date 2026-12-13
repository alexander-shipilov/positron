import type { CodePoint } from "@positron/unicode";

import type { AtKeywordTokenKind } from "../token-kind/at-keyword-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link AtKeywordToken} type represents a CSS `<at-keyword-token>`.
 *
 * @public
 */
export type AtKeywordToken = CodePointsToken<
  AtKeywordTokenKind,
  readonly [CodePoint, ...CodePoint[]]
>;
