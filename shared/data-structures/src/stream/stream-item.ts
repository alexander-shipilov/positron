import type { NonOptional, Primitive } from "@positron/utils";

/**
 * The {@link StreamItem} type represents any non-optional value that can be
 * yielded by a {@link Stream}, including its terminal end item.
 *
 * @remarks
 * `undefined` is excluded from {@link StreamItem} so internal stream state can
 * distinguish an unencountered terminal item from an observed one.
 *
 * @public
 */
export type StreamItem = NonOptional<object | Primitive>;
