import type { Nullish } from "@positron/utils";

import type { GlobalParent } from "./global/global-parent";
import type { MemberParent } from "./member/member-parent";

/**
 * The {@link EntityParent} type represents any valid parent entity in a
 * specification AST, or `null` for root and standalone entities.
 *
 * @public
 */
export type EntityParent = Nullish<GlobalParent | MemberParent>;
