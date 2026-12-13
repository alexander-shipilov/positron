import type { Newable } from "@positron/utils";

import type { SpecCallable } from "./@x/spec-model";
import type { Parametrize } from "./shared/parametrize";

export type NewableSignature<TNewable extends Newable> = SpecCallable<
  Parametrize<ConstructorParameters<TNewable>>
>;
