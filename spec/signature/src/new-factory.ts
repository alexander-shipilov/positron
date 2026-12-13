import type { Newable } from "@positron/utils";

import type { SpecNew } from "./@x/spec-model";
import type { NewableSignature } from "./newable-signature";

export type NewFactory<TNewable extends Newable> = () => SpecNew<
  NewableSignature<TNewable>
>;
