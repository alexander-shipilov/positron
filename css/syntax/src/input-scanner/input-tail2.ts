import type { CodePoint } from "@positron/unicode";

import type { Input } from "./input";

/**
 * @internal
 */
export type InputTail2<TInput extends Input> =
  TInput extends Input<[CodePoint, CodePoint], infer Tail> ? Tail : Input;
