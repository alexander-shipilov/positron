import type { Sequence } from "./sequence";
import type { SequenceGenerator } from "./sequence-generator";

/**
 * The {@link SequenceFactory} type represents a factory function that creates
 * a stateful {@link Sequence} from an `initial` value and a
 * {@link SequenceGenerator}.
 *
 * @typeParam TValue - The type of values produced by the sequence.
 *
 * @param initial - The initial seed value of the sequence.
 *
 * @param generator - The step function computing each subsequent value.
 *
 * @returns A stateful {@link Sequence} function.
 *
 * @public
 */
export type SequenceFactory<TValue> = (
  initial: TValue,
  generator: SequenceGenerator<TValue>,
) => Sequence<TValue>;
