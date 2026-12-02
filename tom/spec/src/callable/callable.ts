import type { Any } from "@positron/utils";

export type Callable<TArgs extends readonly Any[] = Any[], TReturn = Any> = (
  ...args: TArgs
) => TReturn;
