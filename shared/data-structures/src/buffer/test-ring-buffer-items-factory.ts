/**
 * The {@link TestRingBufferItemsFactory} type represents a factory function
 * that generates an array of `count` distinct elements for
 * {@link testRingBuffer}.
 *
 * @typeParam TValue - The type of elements stored in the buffer under test.
 *
 * @param count - The number of distinct items to generate.
 *
 * @returns An array of `count` distinct `TValue` elements.
 *
 * @public
 */
export type TestRingBufferItemsFactory<TValue> = (count: number) => TValue[];
