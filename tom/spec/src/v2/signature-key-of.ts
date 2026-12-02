import type { KeyOf } from "@positron/utils";

import type { SignatureKey } from "./signature-key";

export type SignatureKeyOf<
  TTarget,
  TKey extends SignatureKey = SignatureKey,
> = KeyOf<TTarget, TKey>;
