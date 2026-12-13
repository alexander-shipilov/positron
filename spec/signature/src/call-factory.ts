import type { Callable } from "@positron/utils";

import type { SpecCall } from "./@x/spec-model";
import type { CallableSignature } from "./signature/callable-signature";

export type CallFactory<TCallable extends Callable> = () => SpecCall<
  CallableSignature<TCallable>
>;
