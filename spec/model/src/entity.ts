import type { Call } from "./entities/call/call";
import type { Constant } from "./entities/constant/constant";
import type { Func } from "./entities/func/func";
import type { Indexer } from "./entities/indexer/indexer";
import type { Interface } from "./entities/interface/interface";
import type { Method } from "./entities/method/method";
import type { Namespace } from "./entities/namespace/namespace";
import type { New } from "./entities/new/new";
import type { Package } from "./entities/package/package";
import type { Param } from "./entities/param/param";
import type { Property } from "./entities/property/property";
import type { TypeParam } from "./entities/type-param/type-param";
import type { Type } from "./entities/type/type";
import type { Variable } from "./entities/variable/variable";

/**
 * The {@link Entity} type represents the discriminated union of all
 * specification AST entities.
 *
 * @public
 */
export type Entity =
  | Call
  | Constant
  | Func
  | Indexer
  | Interface
  | Method
  | Namespace
  | New
  | Package
  | Param
  | Property
  | Type
  | TypeParam
  | Variable;
