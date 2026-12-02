import type { Any } from "@positron/utils";

export type Instantiable<
  TArgs extends Any[] = Any[],
  TInstance = Any,
> = abstract new (...args: TArgs) => TInstance;
