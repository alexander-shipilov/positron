import { describe, expect, it } from "@jest/globals";

import type { Nullish } from "@positron/utils";

import type { StreamItem } from "../stream-item";
import { testStream } from "../test-stream";

import { AbstractStream } from "./abstract-stream";

class ArrayStream<TItem extends StreamItem> extends AbstractStream<TItem> {
  #index = 0;
  readonly #items: readonly TItem[];

  public constructor(items: readonly TItem[]) {
    super();
    this.#items = items;
  }

  protected override next(): Nullish<TItem> {
    if (this.#index < this.#items.length) {
      return this.#items[this.#index++];
    }

    return null;
  }
}

describe(`class ${AbstractStream.name}`, () => {
  testStream(
    (items) => new ArrayStream(items),
    (count) => Array.from({ length: count }, (_, index) => index),
  );

  it("should delegate sequential reads to subclass `.next()`", () => {
    const stream = new ArrayStream([10, 20]);

    expect(stream.lookahead()).toBe(10);
    expect(stream.lookahead(1)).toBe(20);
    expect(stream.consume()).toBe(10);
    expect(stream.consume()).toBe(20);
    expect(stream.consume()).toBeNull();
  });
});
