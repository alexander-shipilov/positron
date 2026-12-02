import { jest } from "@jest/globals";

import type { Nullish } from "@positron/utils";

import type { StreamItem } from "../stream-item";
import type { StreamNext } from "../stream-next";

export function createNext<TItem extends StreamItem>(
  items: readonly TItem[],
): jest.Mock<StreamNext<TItem>> {
  let index = 0;

  return jest.fn<StreamNext<TItem>>(() => {
    let item: Nullish<TItem> = null;

    if (index < items.length) {
      item = items[index];
      index += 1;
    }

    return item;
  });
}
