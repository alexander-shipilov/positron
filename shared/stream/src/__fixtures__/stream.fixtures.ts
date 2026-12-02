import { jest } from "@jest/globals";

import type { StreamItem } from "../stream-item";
import type { StreamNext } from "../stream-next";
import { STREAM_END } from "../stream-end";

export function createNext<TItem>(
  items: readonly TItem[],
): jest.Mock<StreamNext<TItem>> {
  let index = 0;

  return jest.fn<StreamNext<TItem>>(() => {
    let item: StreamItem<TItem> = STREAM_END;

    if (index < items.length) {
      item = items[index];
      index += 1;
    }

    return item;
  });
}
