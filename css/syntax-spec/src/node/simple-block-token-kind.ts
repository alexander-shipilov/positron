import type { LeftCurlyBracketNodeKind } from "../node-kind/left-curly-bracket-node-kind";
import type { LeftParenNodeKind } from "../node-kind/left-paren-node-kind";
import type { LeftSquareBracketNodeKind } from "../node-kind/left-square-bracket-node-kind";

/**
 * The {@link SimpleBlockTokenKind} type represents the opening bracket token
 * kinds (`"{"`, `"["`, or `"("`) that can start a {@link SimpleBlockNode}.
 *
 * @public
 */
export type SimpleBlockTokenKind =
  LeftCurlyBracketNodeKind | LeftParenNodeKind | LeftSquareBracketNodeKind;
