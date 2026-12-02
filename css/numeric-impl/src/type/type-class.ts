import type { Newable } from "@positron/utils";

import type { Type } from "./type";
import type { TypeOpts } from "./type-opts";

/**
 * The {@link TypeClass} type represents a constructor for a {@link Type}
 * segment configured with {@link TypeOpts}.
 *
 * @public
 */
export type TypeClass = Newable<Type, [opts: TypeOpts]>;
