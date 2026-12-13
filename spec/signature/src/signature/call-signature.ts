import type { Callable } from "@positron/utils";

import type { CALL_SYMBOL } from "../symbol/call-symbol";

import type { CallableSignature } from "./callable-signature";
import type { PropsSignature } from "./props-signature";

/**
 * @public
 */
export type CallSignature<TTarget> = TTarget extends Callable
  ? PropsSignature<TTarget> & {
      readonly [CALL_SYMBOL]: CallableSignature<TTarget>;
    }
  : PropsSignature<TTarget>;
