import type { Queue } from "../queue/queue";

import type { BufferLike } from "./buffer-like";

/**
 * The {@link RingBuffer} interface extends {@link BufferLike} and
 * {@link Queue} with random-access updates over active elements and buffer
 * clearing.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export interface RingBuffer<TValue> extends BufferLike<TValue>, Queue<TValue> {
  /**
   * The {@link RingBuffer.clear} method removes all active elements, resetting
   * {@link Sized.size} to `0`.
   */
  clear(): void;

  /**
   * The {@link RingBuffer.update} method overwrites the active element at
   * zero-based `index` from the front of the buffer.
   *
   * @param index - The zero-based logical element index to update.
   *
   * @param value - The new value to store.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  update(index: number, value: TValue): void;
}
