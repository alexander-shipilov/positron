import type { CodePoint } from "@positron/unicode";

import type { IdentTokenKind } from "../token-kind/ident-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link IdentToken} type represents a CSS `<ident-token>`.
 *
 * @public
 */
export type IdentToken = CodePointsToken<
  IdentTokenKind,
  readonly [CodePoint, ...CodePoint[]]
>;
