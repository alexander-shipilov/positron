import type { CodePoint } from "@positron/unicode";

import type { Input } from "./input";

/**
 * @internal
 */
export type InputTail3<TInput extends Input> =
  TInput extends Input<[CodePoint, CodePoint, CodePoint], infer Tail>
    ? Tail
    : Input;
