import { jest } from "@jest/globals";

import type { StreamItem } from "../stream-item";
import type { StreamNext } from "../stream-next";

export function createNext<TItem extends StreamItem>(
  items: readonly TItem[],
  end: TItem,
): jest.Mock<StreamNext<TItem>> {
  let index = 0;

  return jest.fn<StreamNext<TItem>>(() => {
    let item: TItem = end;

    if (index < items.length) {
      item = items[index];
      index += 1;
    }

    return item;
  });
}
