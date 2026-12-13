import type { AtKeywordNodeKind } from "./at-keyword-node-kind";
import type { AtRuleNodeKind } from "./at-rule-node-kind";
import type { BadStringNodeKind } from "./bad-string-node-kind";
import type { BadUrlNodeKind } from "./bad-url-node-kind";
import type { CdcNodeKind } from "./cdc-node-kind";
import type { CdoNodeKind } from "./cdo-node-kind";
import type { ColonNodeKind } from "./colon-node-kind";
import type { CommaNodeKind } from "./comma-node-kind";
import type { DeclarationNodeKind } from "./declaration-node-kind";
import type { DelimNodeKind } from "./delim-node-kind";
import type { DimensionNodeKind } from "./dimension-node-kind";
import type { FunctionNodeKind } from "./function-node-kind";
import type { HashNodeKind } from "./hash-node-kind";
import type { IdentNodeKind } from "./ident-node-kind";
import type { LeftCurlyBracketNodeKind } from "./left-curly-bracket-node-kind";
import type { LeftParenNodeKind } from "./left-paren-node-kind";
import type { LeftSquareBracketNodeKind } from "./left-square-bracket-node-kind";
import type { NumberNodeKind } from "./number-node-kind";
import type { PercentageNodeKind } from "./percentage-node-kind";
import type { QualifiedRuleNodeKind } from "./qualified-rule-node-kind";
import type { RightCurlyBracketNodeKind } from "./right-curly-bracket-node-kind";
import type { RightParenNodeKind } from "./right-paren-node-kind";
import type { RightSquareBracketNodeKind } from "./right-square-bracket-node-kind";
import type { SemicolonNodeKind } from "./semicolon-node-kind";
import type { SimpleBlockNodeKind } from "./simple-block-node-kind";
import type { StringNodeKind } from "./string-node-kind";
import type { UnicodeRangeNodeKind } from "./unicode-range-node-kind";
import type { UrlNodeKind } from "./url-node-kind";
import type { WhitespaceNodeKind } from "./whitespace-node-kind";

/**
 * The {@link NodeKind} type represents the union of discriminant string
 * literals for all CSS Syntax Module Level 3 AST nodes.
 *
 * @public
 */
export type NodeKind =
  | AtKeywordNodeKind
  | AtRuleNodeKind
  | BadStringNodeKind
  | BadUrlNodeKind
  | CdcNodeKind
  | CdoNodeKind
  | ColonNodeKind
  | CommaNodeKind
  | DeclarationNodeKind
  | DelimNodeKind
  | DimensionNodeKind
  | FunctionNodeKind
  | HashNodeKind
  | IdentNodeKind
  | LeftCurlyBracketNodeKind
  | LeftParenNodeKind
  | LeftSquareBracketNodeKind
  | NumberNodeKind
  | PercentageNodeKind
  | QualifiedRuleNodeKind
  | RightCurlyBracketNodeKind
  | RightParenNodeKind
  | RightSquareBracketNodeKind
  | SemicolonNodeKind
  | SimpleBlockNodeKind
  | StringNodeKind
  | UnicodeRangeNodeKind
  | UrlNodeKind
  | WhitespaceNodeKind;
