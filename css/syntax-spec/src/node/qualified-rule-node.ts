import type { LeftCurlyBracketNodeKind } from "../node-kind/left-curly-bracket-node-kind";
import type { QualifiedRuleNodeKind } from "../node-kind/qualified-rule-node-kind";

import type { ComponentValueNode } from "./component-value-node";
import type { GenericNode } from "./generic-node";
import type { SimpleBlockNode } from "./simple-block-node";

/**
 * The {@link QualifiedRuleNode} interface represents a parsed CSS qualified
 * rule (`prelude { block }`).
 *
 * @public
 */
export interface QualifiedRuleNode extends GenericNode<QualifiedRuleNodeKind> {
  /**
   * The {@link QualifiedRuleNode.block} read-only property returns the
   * curly-bracket block containing the rule's declarations and nested rules.
   */
  readonly block: SimpleBlockNode<LeftCurlyBracketNodeKind>;

  /**
   * The {@link QualifiedRuleNode.prelude} read-only property returns the
   * sequence of component values preceding the rule block.
   */
  readonly prelude: readonly ComponentValueNode[];
}
