import type { Newable } from "@positron/utils";

import type { Type } from "./type";
import type { TypeOpts } from "./type-opts";

/**
 * @public
 */
export type TypeClass = Newable<Type, [opts: TypeOpts]>;
