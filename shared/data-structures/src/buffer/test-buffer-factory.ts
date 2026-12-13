import type { Buffer } from "./buffer";

/**
 * The {@link TestBufferFactory} type represents a factory function used by
 * {@link testBuffer} to instantiate an empty {@link Buffer} implementation.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @returns A fresh, empty {@link Buffer} instance.
 *
 * @public
 */
export type TestBufferFactory<TValue> = () => Buffer<TValue>;
