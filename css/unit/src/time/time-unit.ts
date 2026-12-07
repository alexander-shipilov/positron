import type { MsUnit } from "./ms-unit";
import type { SUnit } from "./s-unit";

/**
 * The {@link TimeUnit} type represent the units denoted by CSS
 * specification as `<time>`.
 *
 * @remarks
 * The `<time>` unit represents the duration.
 *
 * All `<time>` units are compatible, and {@link SUnit} is their
 * canonical unit.
 *
 * @public
 */
export type TimeUnit =
  | MsUnit //
  | SUnit;
