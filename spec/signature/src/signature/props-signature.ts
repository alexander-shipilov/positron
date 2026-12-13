import type { KeyOf } from "@positron/utils";

import type { PropSignature } from "./prop-signature";

/**
 * @public
 */
export type PropsSignature<TTarget> = {
  readonly [Key in KeyOf<TTarget>]: PropSignature<TTarget, Key>;
};
