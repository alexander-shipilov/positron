import type { Func } from "../func/func";
import type { Indexer } from "../indexer/indexer";
import type { Interface } from "../interface/interface";
import type { Method } from "../method/method";
import type { Property } from "../property/property";
import type { Variable } from "../variable/variable";

/**
 * @public
 */
export type MemberParent =
  Func | Indexer | Interface | Method | Property | Variable;
