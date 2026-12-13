import type { CodePoint } from "@positron/unicode";

import type { Input } from "./input";

/**
 * @internal
 */
export type InputTail1<TInput extends Input> =
  TInput extends Input<[CodePoint], infer Tail> ? Tail : Input;
