import type { Stream } from "@positron/data-structures";

import type { Node } from "./node/node";

/**
 * The {@link SyntaxStream} interface represents a sequential
 * {@link @positron/data-structures#Stream} of parsed CSS AST {@link Node}
 * items.
 *
 * @typeParam TNode - The specific {@link Node} subtype yielded by the stream.
 *
 * @public
 */
export type SyntaxStream<TNode extends Node = Node> = Stream<TNode>;
