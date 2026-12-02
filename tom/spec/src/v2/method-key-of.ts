import type { KeyOf } from "@positron/utils";

import type { Callable } from "../callable";

export type MethodKeyOf<
  TTarget,
  TKey extends PropertyKey = PropertyKey,
> = KeyOf<{
  [Key in KeyOf<TTarget, TKey>]: TTarget[Key] extends Callable ? Key : never;
}>;
