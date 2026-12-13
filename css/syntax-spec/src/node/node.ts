import type { AtRuleNode } from "./at-rule-node";
import type { ComponentValueNode } from "./component-value-node";
import type { DeclarationNode } from "./declaration-node";
import type { QualifiedRuleNode } from "./qualified-rule-node";

/**
 * The {@link Node} type represents the discriminated union of all CSS Syntax
 * Module Level 3 AST nodes.
 *
 * @public
 */
export type Node =
  AtRuleNode | ComponentValueNode | DeclarationNode | QualifiedRuleNode;
