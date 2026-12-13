/**
 * The {@link SequenceGenerator} type represents a step function that computes
 * the next value in a sequence from its `current` value.
 *
 * @typeParam TValue - The type of values produced by the sequence.
 *
 * @param current - The previous value in the sequence.
 *
 * @returns The next value in the sequence.
 *
 * @public
 */
export type SequenceGenerator<TValue> = (current: TValue) => TValue;
