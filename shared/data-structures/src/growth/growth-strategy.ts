import type { SequenceGenerator } from "../sequence/sequence-generator";

/**
 * The {@link GrowthStrategy} type represents a step function that computes the
 * next numeric value in a non-decreasing sequence from `current`.
 *
 * @public
 */
export type GrowthStrategy = SequenceGenerator<number>;
