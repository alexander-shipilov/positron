import type { Primitive } from "@positron/utils";

/**
 * The {@link StreamItem} type represents any valid non-nullable value that can
 * be yielded by a {@link Stream}.
 *
 * @remarks
 *
 * Both `null` and `undefined` are excluded from {@link StreamItem} because
 * they carry dedicated sentinel semantics across stream operations:
 *
 * - `null` signals that the end of the stream (EOF) has been reached.
 *
 * - `undefined` indicates a non-existent element (for example, when calling
 *   {@link Stream.lookahead} with a negative or non-integer offset).
 *
 * @public
 */
export type StreamItem = NonNullable<object | Primitive>;
