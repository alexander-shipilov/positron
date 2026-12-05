import type { Nullish } from "@positron/utils";

import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamEntry} type represents a `[item, index]` tuple yielded
 * when iterating over a {@link Stream}.
 *
 * @typeParam TItem - The type of the stream item, or `null` at the end of
 * the stream.
 *
 * @public
 */
export type StreamEntry<TItem extends Nullish<StreamItem>> = [TItem, number];
