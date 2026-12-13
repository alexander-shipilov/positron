import type { Nullish } from "@positron/utils";

import type { AtRuleNodeKind } from "../node-kind/at-rule-node-kind";
import type { LeftCurlyBracketNodeKind } from "../node-kind/left-curly-bracket-node-kind";

import type { ComponentValueNode } from "./component-value-node";
import type { GenericNode } from "./generic-node";
import type { SimpleBlockNode } from "./simple-block-node";

/**
 * The {@link AtRuleNode} interface represents a parsed CSS `@rule` AST node.
 *
 * @public
 */
export interface AtRuleNode extends GenericNode<AtRuleNodeKind> {
  /**
   * The {@link AtRuleNode.block} read-only property returns the curly-bracket
   * block of the at-rule, or `null` if the at-rule is terminated by `;`.
   */
  readonly block: Nullish<SimpleBlockNode<LeftCurlyBracketNodeKind>>;

  /**
   * The {@link AtRuleNode.name} read-only property returns the unescaped name
   * of the at-rule (without the leading `@`).
   */
  readonly name: string;

  /**
   * The {@link AtRuleNode.prelude} read-only property returns the sequence of
   * component values preceding the at-rule block or semicolon.
   */
  readonly prelude: readonly ComponentValueNode[];
}
