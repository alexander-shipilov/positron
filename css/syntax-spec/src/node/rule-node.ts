import type { AtRuleNode } from "./at-rule-node";
import type { QualifiedRuleNode } from "./qualified-rule-node";

/**
 * The {@link RuleNode} type represents any CSS rule AST node (`AtRuleNode` or
 * `QualifiedRuleNode`).
 *
 * @public
 */
export type RuleNode = AtRuleNode | QualifiedRuleNode;
