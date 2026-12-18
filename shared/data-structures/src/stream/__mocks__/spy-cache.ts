import { jest } from "@jest/globals";

import type { StreamCacheClass } from "../stream-cache-class";
import type { StreamItem } from "../stream-item";
import { ArrayRingBuffer } from "../../array/array-ring-buffer";

import Mock = jest.Mock;

export type SpyCacheOptions<TItem extends StreamItem> = ConstructorParameters<
  StreamCacheClass<TItem>
>[0];

export class SpyCache<TItem extends StreamItem> extends ArrayRingBuffer<TItem> {
  public readonly dequeueSpy: Mock<() => TItem> = jest.fn<() => TItem>();

  public readonly enqueueSpy: Mock<(item: TItem) => void> =
    jest.fn<(item: TItem) => void>();

  public readonly received: SpyCacheOptions<TItem>[] = [];

  public constructor(options: SpyCacheOptions<TItem>) {
    super(options);
    this.received.push(options);
  }

  public override dequeue(): TItem {
    this.dequeueSpy();

    return super.dequeue();
  }

  public override enqueue(item: TItem): void {
    this.enqueueSpy(item);
    super.enqueue(item);
  }
}
