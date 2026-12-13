import type { LinearBuffer } from "./linear-buffer";

/**
 * The {@link TestLinearBufferFactory} type represents a factory function used
 * by {@link testLinearBuffer} to instantiate an empty {@link LinearBuffer}
 * implementation.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @returns A fresh, empty {@link LinearBuffer} instance.
 *
 * @public
 */
export type TestLinearBufferFactory<TValue> = () => LinearBuffer<TValue>;
