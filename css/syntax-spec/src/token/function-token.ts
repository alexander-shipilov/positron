import type { CodePoint } from "@positron/unicode";

import type { FunctionTokenKind } from "../token-kind/function-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link FunctionToken} type represents a CSS `<function-token>`.
 *
 * @public
 */
export type FunctionToken = CodePointsToken<
  FunctionTokenKind,
  readonly [CodePoint, ...CodePoint[]]
>;
