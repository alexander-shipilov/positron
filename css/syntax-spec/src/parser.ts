import type { Nullish } from "@positron/utils";

import type { ComponentValueNode } from "./node/component-value-node";
import type { DeclarationNode } from "./node/declaration-node";
import type { RuleNode } from "./node/rule-node";
import type { SyntaxStream } from "./syntax-stream";
import type { TokenStream } from "./token-stream";

/**
 * The {@link Parser} interface defines the CSS Syntax Module Level 3 entry
 * points for parsing token streams into materialized AST nodes.
 *
 * @public
 */
export interface Parser {
  /**
   * The {@link Parser.parseCommaSeparatedComponentValueList} method parses a
   * comma-separated list of component values from `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns An array of component value sequences split by top-level commas.
   */
  parseCommaSeparatedComponentValueList(
    tokens: TokenStream,
  ): readonly (readonly ComponentValueNode[])[];

  /**
   * The {@link Parser.parseComponentValue} method parses a single
   * {@link ComponentValueNode} from `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns The parsed {@link ComponentValueNode}, or `null` if the stream is
   * empty or contains only whitespace.
   */
  parseComponentValue(tokens: TokenStream): Nullish<ComponentValueNode>;

  /**
   * The {@link Parser.parseComponentValueList} method parses all component
   * values from `tokens` until EOF.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns An array of parsed {@link ComponentValueNode} items.
   */
  parseComponentValueList(tokens: TokenStream): readonly ComponentValueNode[];

  /**
   * The {@link Parser.parseDeclaration} method parses a single
   * {@link DeclarationNode} from `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns The parsed {@link DeclarationNode}, or `null` if invalid.
   */
  parseDeclaration(tokens: TokenStream): Nullish<DeclarationNode>;

  /**
   * The {@link Parser.parseDeclarationList} method parses a stream of
   * declarations and nested rules from `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns A {@link SyntaxStream} yielding {@link DeclarationNode} and
   * {@link RuleNode} items.
   */
  parseDeclarationList(tokens: TokenStream): SyntaxStream;

  /**
   * The {@link Parser.parseRule} method parses a single top-level
   * {@link RuleNode} from `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns The parsed {@link RuleNode}, or `null` if invalid.
   */
  parseRule(tokens: TokenStream): Nullish<RuleNode>;

  /**
   * The {@link Parser.parseRuleList} method parses a sequence of rules from
   * `tokens`.
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns A {@link SyntaxStream} yielding {@link RuleNode} items.
   */
  parseRuleList(tokens: TokenStream): SyntaxStream;

  /**
   * The {@link Parser.parseStylesheet} method parses a top-level stylesheet
   * from `tokens` (ignoring top-level `<CDO-token>` and `<CDC-token>`).
   *
   * @param tokens - The input {@link TokenStream}.
   *
   * @returns A {@link SyntaxStream} yielding top-level {@link RuleNode} items.
   */
  parseStylesheet(tokens: TokenStream): SyntaxStream;
}
