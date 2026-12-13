import type { Newable } from "@positron/utils";

import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";

import type { StreamCache } from "./stream-cache";
import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamCacheClass} type represents a constructor creating empty
 * {@link StreamCache} instances configured with `options`.
 *
 * @typeParam TItem - The type of cached stream items.
 *
 * @public
 */
export type StreamCacheClass<TItem extends StreamItem> = Newable<
  StreamCache<TItem>,
  [options: ResizableIndexedOptions]
>;
