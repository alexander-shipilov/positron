import type { Newable } from "@positron/utils";

import type { NewableSignature } from "../newable-signature";
import type { NEW_SYMBOL } from "../symbol/new-symbol";

import type { CallSignature } from "./call-signature";

/**
 * @public
 */
export type NewSignature<TTarget> = TTarget extends Newable
  ? CallSignature<TTarget> & {
      readonly [NEW_SYMBOL]: NewableSignature<TTarget>;
    }
  : CallSignature<TTarget>;
