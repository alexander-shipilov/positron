import type { Callable } from "@positron/utils";

import type { SpecCallable } from "../@x/spec-model";
import type { Parametrize } from "../shared/parametrize";

/**
 * @public
 */
export type CallableSignature<TCallable extends Callable> = SpecCallable<
  Parametrize<Parameters<TCallable>>
>;
