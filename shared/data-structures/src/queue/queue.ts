import type { Sized } from "../sized/sized";

/**
 * The {@link Queue} interface represents a FIFO collection supporting appending
 * elements to the back and removing elements from the front.
 *
 * @typeParam TValue - The type of elements stored in the queue.
 *
 * @public
 */
export interface Queue<TValue> extends Sized<number> {
  /**
   * The {@link Queue.maxSize} read-only property represents the maximum number
   * of elements that can be stored in this queue.
   */
  readonly maxSize: number;

  /**
   * The {@link Queue.dequeue} method removes and returns the front element of
   * the queue.
   *
   * @returns The removed front element.
   *
   * @throws `RangeError` If the queue is empty (`size === 0`).
   */
  dequeue(): TValue;

  /**
   * The {@link Queue.enqueue} method appends `value` to the back of the queue.
   *
   * @param value - The value to append.
   *
   * @throws `RangeError` If appending would exceed {@link Queue.maxSize}.
   */
  enqueue(value: TValue): void;
}
