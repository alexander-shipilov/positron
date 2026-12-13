import type { AtKeywordNode } from "./at-keyword-node";
import type { BadStringNode } from "./bad-string-node";
import type { BadUrlNode } from "./bad-url-node";
import type { CdcNode } from "./cdc-node";
import type { CdoNode } from "./cdo-node";
import type { ColonNode } from "./colon-node";
import type { CommaNode } from "./comma-node";
import type { DelimNode } from "./delim-node";
import type { DimensionNode } from "./dimension-node";
import type { HashNode } from "./hash-node";
import type { IdentNode } from "./ident-node";
import type { LeftCurlyBracketNode } from "./left-curly-bracket-node";
import type { LeftParenNode } from "./left-paren-node";
import type { LeftSquareBracketNode } from "./left-square-bracket-node";
import type { NumberNode } from "./number-node";
import type { PercentageNode } from "./percentage-node";
import type { RightCurlyBracketNode } from "./right-curly-bracket-node";
import type { RightParenNode } from "./right-paren-node";
import type { RightSquareBracketNode } from "./right-square-bracket-node";
import type { SemicolonNode } from "./semicolon-node";
import type { StringNode } from "./string-node";
import type { UnicodeRangeNode } from "./unicode-range-node";
import type { UrlNode } from "./url-node";
import type { WhitespaceNode } from "./whitespace-node";

/**
 * The {@link PreservedTokenNode} type represents the union of all leaf token
 * AST nodes that can appear as component values.
 *
 * @public
 */
export type PreservedTokenNode =
  | AtKeywordNode
  | BadStringNode
  | BadUrlNode
  | CdcNode
  | CdoNode
  | ColonNode
  | CommaNode
  | DelimNode
  | DimensionNode
  | HashNode
  | IdentNode
  | LeftCurlyBracketNode
  | LeftParenNode
  | LeftSquareBracketNode
  | NumberNode
  | PercentageNode
  | RightCurlyBracketNode
  | RightParenNode
  | RightSquareBracketNode
  | SemicolonNode
  | StringNode
  | UnicodeRangeNode
  | UrlNode
  | WhitespaceNode;
