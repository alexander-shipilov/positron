import type { RingBuffer } from "./ring-buffer";

/**
 * The {@link TestRingBufferFactory} type represents a factory function used by
 * {@link testRingBuffer} to instantiate an empty {@link RingBuffer}
 * implementation.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @returns A fresh, empty {@link RingBuffer} instance.
 *
 * @public
 */
export type TestRingBufferFactory<TValue> = () => RingBuffer<TValue>;
